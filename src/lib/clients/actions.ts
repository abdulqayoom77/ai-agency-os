"use server";

import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/db/prisma";
import { createClientSchema, updateClientSchema } from "@/lib/validations/client";

export type ClientActionSuccess = {
  success: true;
  data: unknown;
};

export type ClientActionError = {
  success: false;
  error: string;
};

export type ClientActionResult = ClientActionSuccess | ClientActionError;

async function getAuthenticatedUserId(): Promise<string> {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true },
  });

  if (!user) {
    throw new Error("User not found");
  }

  return session.user.id;
}

export async function getClients(): Promise<ClientActionResult> {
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

export async function getClient(id: string): Promise<ClientActionResult> {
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
): Promise<ClientActionResult> {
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
): Promise<ClientActionResult> {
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

export async function deleteClient(id: string): Promise<ClientActionResult> {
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
