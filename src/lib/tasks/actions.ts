"use server";

import { getAuthenticatedUserId, getOrganizationId } from "@/lib/auth/helpers";
import { prisma } from "@/lib/db/prisma";
import { createTaskSchema, updateTaskSchema, updateTaskStatusSchema, type TaskData } from "@/lib/validations/task";
import { withRateLimit } from "@/lib/rate-limit/actions";

export type TaskActionSuccess<T = unknown> = {
  success: true;
  data: T;
};

export type TaskActionError = {
  success: false;
  error: string;
};

export type TaskActionResult<T = unknown> = TaskActionSuccess<T> | TaskActionError;

export async function getTasks(): Promise<TaskActionResult<TaskData[]>> {
  try {
    const organizationId = await getOrganizationId();

    const tasks = await prisma.task.findMany({
      where: {
        organizationId,
        deletedAt: null,
      },
      include: {
        project: {
          select: { id: true, name: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return { success: true, data: tasks };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch tasks";
    return { success: false, error: message };
  }
}

export async function getTask(id: string): Promise<TaskActionResult<TaskData>> {
  try {
    const organizationId = await getOrganizationId();

    const task = await prisma.task.findFirst({
      where: {
        id,
        organizationId,
        deletedAt: null,
      },
      include: {
        project: {
          select: { id: true, name: true },
        },
      },
    });

    if (!task) {
      return { success: false, error: "Task not found" };
    }

    return { success: true, data: task };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch task";
    return { success: false, error: message };
  }
}

export async function createTask(
  _prevState: TaskActionResult,
  formData: FormData,
): Promise<TaskActionResult<TaskData>> {
  return withRateLimit("create", async () => {
    const userId = await getAuthenticatedUserId();
    const organizationId = await getOrganizationId();

    const parsed = createTaskSchema.safeParse({
      title: formData.get("title"),
      description: formData.get("description") || undefined,
      status: formData.get("status") || undefined,
      priority: formData.get("priority") || undefined,
      dueDate: formData.get("dueDate") || undefined,
      projectId: formData.get("projectId"),
    });

    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message);
    }

    const data = parsed.data;

    const task = await prisma.task.create({
      data: {
        title: data.title,
        description: data.description || null,
        status: data.status,
        priority: data.priority,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
        projectId: data.projectId,
        userId,
        organizationId,
      },
      include: {
        project: {
          select: { id: true, name: true },
        },
      },
    });

    return task;
  }) as Promise<TaskActionResult<TaskData>>;
}

export async function updateTask(
  id: string,
  _prevState: TaskActionResult,
  formData: FormData,
): Promise<TaskActionResult<TaskData>> {
  return withRateLimit("update", async () => {
    const organizationId = await getOrganizationId();

    const existing = await prisma.task.findFirst({
      where: { id, organizationId, deletedAt: null },
    });

    if (!existing) {
      throw new Error("Task not found");
    }

    const parsed = updateTaskSchema.safeParse({
      title: formData.get("title") || undefined,
      description: formData.get("description") || undefined,
      status: formData.get("status") || undefined,
      priority: formData.get("priority") || undefined,
      dueDate: formData.get("dueDate") || undefined,
      projectId: formData.get("projectId") || undefined,
    });

    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message);
    }

    const data = parsed.data;

    const task = await prisma.task.update({
      where: { id },
      data: {
        ...(data.title !== undefined && { title: data.title }),
        ...(data.description !== undefined && { description: data.description || null }),
        ...(data.status !== undefined && { status: data.status }),
        ...(data.priority !== undefined && { priority: data.priority }),
        ...(data.dueDate !== undefined && { dueDate: data.dueDate ? new Date(data.dueDate) : null }),
        ...(data.projectId !== undefined && { projectId: data.projectId }),
      },
      include: {
        project: {
          select: { id: true, name: true },
        },
      },
    });

    return task;
  }) as Promise<TaskActionResult<TaskData>>;
}

export async function updateTaskStatus(
  id: string,
  status: string,
): Promise<TaskActionResult<TaskData>> {
  return withRateLimit("update", async () => {
    const organizationId = await getOrganizationId();

    const parsed = updateTaskStatusSchema.safeParse({ status });
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message);
    }

    const existing = await prisma.task.findFirst({
      where: { id, organizationId, deletedAt: null },
    });

    if (!existing) {
      throw new Error("Task not found");
    }

    const task = await prisma.task.update({
      where: { id },
      data: { status: parsed.data.status },
      include: {
        project: {
          select: { id: true, name: true },
        },
      },
    });

    return task;
  }) as Promise<TaskActionResult<TaskData>>;
}

export async function getTasksByProject(projectId: string): Promise<TaskActionResult<TaskData[]>> {
  try {
    const organizationId = await getOrganizationId();

    const tasks = await prisma.task.findMany({
      where: {
        organizationId,
        projectId,
        deletedAt: null,
      },
      include: {
        project: {
          select: { id: true, name: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return { success: true, data: tasks };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch tasks";
    return { success: false, error: message };
  }
}

export async function deleteTask(id: string): Promise<TaskActionResult<{ id: string }>> {
  return withRateLimit("delete", async () => {
    const organizationId = await getOrganizationId();

    const existing = await prisma.task.findFirst({
      where: { id, organizationId, deletedAt: null },
    });

    if (!existing) {
      throw new Error("Task not found");
    }

    await prisma.task.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { id };
  }) as Promise<TaskActionResult<{ id: string }>>;
}
