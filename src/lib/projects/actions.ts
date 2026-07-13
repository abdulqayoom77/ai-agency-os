"use server";

import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/db/prisma";
import { createProjectSchema, updateProjectSchema } from "@/lib/validations/project";

export type ProjectActionSuccess = {
  success: true;
  data: unknown;
};

export type ProjectActionError = {
  success: false;
  error: string;
};

export type ProjectActionResult = ProjectActionSuccess | ProjectActionError;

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

export async function getProjects(): Promise<ProjectActionResult> {
  try {
    const userId = await getAuthenticatedUserId();

    const projects = await prisma.project.findMany({
      where: {
        userId,
        deletedAt: null,
      },
      include: {
        client: {
          select: { id: true, name: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return { success: true, data: projects };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch projects";
    return { success: false, error: message };
  }
}

export async function getProject(id: string): Promise<ProjectActionResult> {
  try {
    const userId = await getAuthenticatedUserId();

    const project = await prisma.project.findFirst({
      where: {
        id,
        userId,
        deletedAt: null,
      },
      include: {
        client: {
          select: { id: true, name: true },
        },
      },
    });

    if (!project) {
      return { success: false, error: "Project not found" };
    }

    return { success: true, data: project };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch project";
    return { success: false, error: message };
  }
}

export async function createProject(
  _prevState: ProjectActionResult,
  formData: FormData,
): Promise<ProjectActionResult> {
  try {
    const userId = await getAuthenticatedUserId();

    const parsed = createProjectSchema.safeParse({
      name: formData.get("name"),
      description: formData.get("description") || undefined,
      status: formData.get("status") || undefined,
      clientId: formData.get("clientId") || undefined,
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0].message };
    }

    const data = parsed.data;

    const project = await prisma.project.create({
      data: {
        name: data.name,
        description: data.description || null,
        status: data.status,
        clientId: data.clientId || null,
        userId,
      },
      include: {
        client: {
          select: { id: true, name: true },
        },
      },
    });

    return { success: true, data: project };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create project";
    return { success: false, error: message };
  }
}

export async function updateProject(
  id: string,
  _prevState: ProjectActionResult,
  formData: FormData,
): Promise<ProjectActionResult> {
  try {
    const userId = await getAuthenticatedUserId();

    const existing = await prisma.project.findFirst({
      where: { id, userId, deletedAt: null },
    });

    if (!existing) {
      return { success: false, error: "Project not found" };
    }

    const parsed = updateProjectSchema.safeParse({
      name: formData.get("name") || undefined,
      description: formData.get("description") || undefined,
      status: formData.get("status") || undefined,
      clientId: formData.get("clientId") || undefined,
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0].message };
    }

    const data = parsed.data;

    const project = await prisma.project.update({
      where: { id },
      data: {
        ...(data.name !== undefined && { name: data.name }),
        ...(data.description !== undefined && { description: data.description || null }),
        ...(data.status !== undefined && { status: data.status }),
        ...(data.clientId !== undefined && { clientId: data.clientId || null }),
         },
      include: {
        client: {
          select: { id: true, name: true },
        },
      },
    });

    return { success: true, data: project };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update project";
    return { success: false, error: message };
  }
}

export async function deleteProject(id: string): Promise<ProjectActionResult> {
  try {
    const userId = await getAuthenticatedUserId();

    const existing = await prisma.project.findFirst({
      where: { id, userId, deletedAt: null },
    });

    if (!existing) {
      return { success: false, error: "Project not found" };
    }

    await prisma.project.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { success: true, data: { id } };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete project";
    return { success: false, error: message };
  }
}
