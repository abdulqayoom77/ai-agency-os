"use server";

import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/db/prisma";
import { createTaskSchema, updateTaskSchema, updateTaskStatusSchema } from "@/lib/validations/task";

export type TaskActionSuccess = {
  success: true;
  data: unknown;
};

export type TaskActionError = {
  success: false;
  error: string;
};

export type TaskActionResult = TaskActionSuccess | TaskActionError;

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

export async function getTasks(): Promise<TaskActionResult> {
  try {
    const userId = await getAuthenticatedUserId();

    const tasks = await prisma.task.findMany({
      where: {
        userId,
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

export async function getTask(id: string): Promise<TaskActionResult> {
  try {
    const userId = await getAuthenticatedUserId();

    const task = await prisma.task.findFirst({
      where: {
        id,
        userId,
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
): Promise<TaskActionResult> {
  try {
    const userId = await getAuthenticatedUserId();

    const parsed = createTaskSchema.safeParse({
      title: formData.get("title"),
      description: formData.get("description") || undefined,
      status: formData.get("status") || undefined,
      priority: formData.get("priority") || undefined,
      dueDate: formData.get("dueDate") || undefined,
      projectId: formData.get("projectId"),
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0].message };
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
      },
      include: {
        project: {
          select: { id: true, name: true },
        },
      },
    });

    return { success: true, data: task };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create task";
    return { success: false, error: message };
  }
}

export async function updateTask(
  id: string,
  _prevState: TaskActionResult,
  formData: FormData,
): Promise<TaskActionResult> {
  try {
    const userId = await getAuthenticatedUserId();

    const existing = await prisma.task.findFirst({
      where: { id, userId, deletedAt: null },
    });

    if (!existing) {
      return { success: false, error: "Task not found" };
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
      return { success: false, error: parsed.error.issues[0].message };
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

    return { success: true, data: task };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update task";
    return { success: false, error: message };
  }
}

export async function updateTaskStatus(
  id: string,
  status: string,
): Promise<TaskActionResult> {
  try {
    const userId = await getAuthenticatedUserId();

    const parsed = updateTaskStatusSchema.safeParse({ status });
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0].message };
    }

    const existing = await prisma.task.findFirst({
      where: { id, userId, deletedAt: null },
    });

    if (!existing) {
      return { success: false, error: "Task not found" };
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

    return { success: true, data: task };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update task status";
    return { success: false, error: message };
  }
}

export async function deleteTask(id: string): Promise<TaskActionResult> {
  try {
    const userId = await getAuthenticatedUserId();

    const existing = await prisma.task.findFirst({
      where: { id, userId, deletedAt: null },
    });

    if (!existing) {
      return { success: false, error: "Task not found" };
    }

    await prisma.task.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { success: true, data: { id } };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete task";
    return { success: false, error: message };
  }
}
