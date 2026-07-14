"use server";

import { getAuthenticatedUserId } from "@/lib/auth/helpers";
import { prisma } from "@/lib/db/prisma";
import { createProjectSchema, updateProjectSchema, type ProjectData } from "@/lib/validations/project";

export type ProjectActionSuccess<T = unknown> = {
  success: true;
  data: T;
};

export type ProjectActionError = {
  success: false;
  error: string;
};

export type ProjectActionResult<T = unknown> = ProjectActionSuccess<T> | ProjectActionError;

export async function getProjects(): Promise<ProjectActionResult<ProjectData[]>> {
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

export async function getProject(id: string): Promise<ProjectActionResult<ProjectData>> {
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
): Promise<ProjectActionResult<ProjectData>> {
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
): Promise<ProjectActionResult<ProjectData>> {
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

export async function deleteProject(id: string): Promise<ProjectActionResult<{ id: string }>> {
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

export type ProjectOption = { id: string; name: string };

export async function getProjectOptions(): Promise<ProjectActionResult<ProjectOption[]>> {
  try {
    const userId = await getAuthenticatedUserId();

    const projects = await prisma.project.findMany({
      where: { userId, deletedAt: null },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    });

    return { success: true, data: projects };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch projects";
    return { success: false, error: message };
  }
}
