"use server";

import { getAuthenticatedUserId, getOrganizationId } from "@/lib/auth/helpers";
import { prisma } from "@/lib/db/prisma";
import { createClientSchema, updateClientSchema, type ClientData, type ClientStatus } from "@/lib/validations/client";
import { withRateLimit } from "@/lib/rate-limit/actions";

export type ClientActionSuccess<T = unknown> = {
  success: true;
  data: T;
};

export type ClientActionError = {
  success: false;
  error: string;
};

export type ClientActionResult<T = unknown> = ClientActionSuccess<T> | ClientActionError;

export async function getClients(): Promise<ClientActionResult<ClientData[]>> {
  try {
    const organizationId = await getOrganizationId();

    const clients = await prisma.client.findMany({
      where: {
        organizationId,
        deletedAt: null,
      },
      orderBy: { createdAt: "desc" },
    });

    return { success: true, data: clients };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch clients";
    return { success: false, error: message };
  }
}

export async function getClient(id: string): Promise<ClientActionResult<ClientData>> {
  try {
    const organizationId = await getOrganizationId();

    const client = await prisma.client.findFirst({
      where: {
        id,
        organizationId,
        deletedAt: null,
      },
    });

    if (!client) {
      return { success: false, error: "Client not found" };
    }

    return { success: true, data: client };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch client";
    return { success: false, error: message };
  }
}

export async function createClient(
  _prevState: ClientActionResult,
  formData: FormData,
): Promise<ClientActionResult<ClientData>> {
  return withRateLimit("create", async () => {
    const userId = await getAuthenticatedUserId();
    const organizationId = await getOrganizationId();

    const parsed = createClientSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email") || undefined,
      phone: formData.get("phone") || undefined,
      company: formData.get("company") || undefined,
      status: formData.get("status") || undefined,
      notes: formData.get("notes") || undefined,
    });

    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message);
    }

    const data = parsed.data;

    if (data.email) {
      const existing = await prisma.client.findFirst({
        where: { organizationId, email: data.email, deletedAt: null },
      });
      if (existing) {
        throw new Error("A client with this email already exists");
      }
    }

    const client = await prisma.client.create({
      data: {
        name: data.name,
        email: data.email || null,
        phone: data.phone || null,
        company: data.company || null,
        status: data.status,
        notes: data.notes || null,
        userId,
        organizationId,
      },
    });

    return client;
  }) as Promise<ClientActionResult<ClientData>>;
}

export async function updateClient(
  id: string,
  _prevState: ClientActionResult,
  formData: FormData,
): Promise<ClientActionResult<ClientData>> {
  return withRateLimit("update", async () => {
    const organizationId = await getOrganizationId();

    const existing = await prisma.client.findFirst({
      where: { id, organizationId, deletedAt: null },
    });

    if (!existing) {
      throw new Error("Client not found");
    }

    const parsed = updateClientSchema.safeParse({
      name: formData.get("name") || undefined,
      email: formData.get("email") || undefined,
      phone: formData.get("phone") || undefined,
      company: formData.get("company") || undefined,
      status: formData.get("status") || undefined,
      notes: formData.get("notes") || undefined,
    });

    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message);
    }

    const data = parsed.data;

    if (data.email && data.email !== existing.email) {
      const duplicate = await prisma.client.findFirst({
        where: { organizationId, email: data.email, deletedAt: null, id: { not: id } },
      });
      if (duplicate) {
        throw new Error("A client with this email already exists");
      }
    }

    const client = await prisma.client.update({
      where: { id },
      data: {
        ...(data.name !== undefined && { name: data.name }),
        ...(data.email !== undefined && { email: data.email || null }),
        ...(data.phone !== undefined && { phone: data.phone || null }),
        ...(data.company !== undefined && { company: data.company || null }),
        ...(data.status !== undefined && { status: data.status }),
        ...(data.notes !== undefined && { notes: data.notes || null }),
      },
    });

    return client;
  }) as Promise<ClientActionResult<ClientData>>;
}

export async function deleteClient(id: string): Promise<ClientActionResult<{ id: string }>> {
  return withRateLimit("delete", async () => {
    const organizationId = await getOrganizationId();

    const existing = await prisma.client.findFirst({
      where: { id, organizationId, deletedAt: null },
    });

    if (!existing) {
      throw new Error("Client not found");
    }

    await prisma.client.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { id };
  }) as Promise<ClientActionResult<{ id: string }>>;
}

export type ClientOption = { id: string; name: string };

export type ClientWithRelations = ClientData & {
  projects: {
    id: string
    name: string
    status: string
    createdAt: Date
    tasks: { id: string; status: string }[]
  }[]
}

export async function getClientWithRelations(id: string): Promise<ClientActionResult<ClientWithRelations>> {
  try {
    const organizationId = await getOrganizationId();

    const client = await prisma.client.findFirst({
      where: { id, organizationId, deletedAt: null },
      include: {
        projects: {
          where: { deletedAt: null },
          orderBy: { createdAt: "desc" },
          include: {
            tasks: {
              where: { deletedAt: null },
              select: { id: true, status: true },
            },
          },
        },
      },
    });

    if (!client) {
      return { success: false, error: "Client not found" };
    }

    return { success: true, data: client };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch client";
    return { success: false, error: message };
  }
}

export async function updateClientStatus(
  id: string,
  status: ClientStatus,
): Promise<ClientActionResult<ClientData>> {
  return withRateLimit("update", async () => {
    const organizationId = await getOrganizationId();

    const existing = await prisma.client.findFirst({
      where: { id, organizationId, deletedAt: null },
    });

    if (!existing) {
      throw new Error("Client not found");
    }

    const client = await prisma.client.update({
      where: { id },
      data: { status },
    });

    return client;
  }) as Promise<ClientActionResult<ClientData>>;
}

export async function getClientOptions(): Promise<ClientActionResult<ClientOption[]>> {
  try {
    const organizationId = await getOrganizationId();

    const clients = await prisma.client.findMany({
      where: { organizationId, deletedAt: null },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    });

    return { success: true, data: clients };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch clients";
    return { success: false, error: message };
  }
}
