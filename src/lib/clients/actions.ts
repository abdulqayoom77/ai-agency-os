"use server";

import { getAuthenticatedUserId } from "@/lib/auth/helpers";
import { prisma } from "@/lib/db/prisma";
import { createClientSchema, updateClientSchema, type ClientData } from "@/lib/validations/client";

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
    const userId = await getAuthenticatedUserId();

    const clients = await prisma.client.findMany({
      where: {
        userId,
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
    const userId = await getAuthenticatedUserId();

    const client = await prisma.client.findFirst({
      where: {
        id,
        userId,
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
  try {
    const userId = await getAuthenticatedUserId();

    const parsed = createClientSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email") || undefined,
      phone: formData.get("phone") || undefined,
      company: formData.get("company") || undefined,
      status: formData.get("status") || undefined,
      notes: formData.get("notes") || undefined,
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0].message };
    }

    const data = parsed.data;

    if (data.email) {
      const existing = await prisma.client.findFirst({
        where: { userId, email: data.email, deletedAt: null },
      });
      if (existing) {
        return { success: false, error: "A client with this email already exists" };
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
      },
    });

    return { success: true, data: client };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create client";
    return { success: false, error: message };
  }
}

export async function updateClient(
  id: string,
  _prevState: ClientActionResult,
  formData: FormData,
): Promise<ClientActionResult<ClientData>> {
  try {
    const userId = await getAuthenticatedUserId();

    const existing = await prisma.client.findFirst({
      where: { id, userId, deletedAt: null },
    });

    if (!existing) {
      return { success: false, error: "Client not found" };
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
      return { success: false, error: parsed.error.issues[0].message };
    }

    const data = parsed.data;

    if (data.email && data.email !== existing.email) {
      const duplicate = await prisma.client.findFirst({
        where: { userId, email: data.email, deletedAt: null, id: { not: id } },
      });
      if (duplicate) {
        return { success: false, error: "A client with this email already exists" };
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

    return { success: true, data: client };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update client";
    return { success: false, error: message };
  }
}

export async function deleteClient(id: string): Promise<ClientActionResult<{ id: string }>> {
  try {
    const userId = await getAuthenticatedUserId();

    const existing = await prisma.client.findFirst({
      where: { id, userId, deletedAt: null },
    });

    if (!existing) {
      return { success: false, error: "Client not found" };
    }

    await prisma.client.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { success: true, data: { id } };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete client";
    return { success: false, error: message };
  }
}

export type ClientOption = { id: string; name: string };

export async function getClientOptions(): Promise<ClientActionResult<ClientOption[]>> {
  try {
    const userId = await getAuthenticatedUserId();

    const clients = await prisma.client.findMany({
      where: { userId, deletedAt: null },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    });

    return { success: true, data: clients };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch clients";
    return { success: false, error: message };
  }
}
