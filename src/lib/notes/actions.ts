"use server";

import { type Prisma } from "@/generated/prisma/client";
import { getAuthenticatedUserId, getOrganizationId } from "@/lib/auth/helpers";
import { prisma } from "@/lib/db/prisma";
import {
  CreateNoteSchema,
  UpdateNoteSchema,
  type CreateNoteInput,
  type UpdateNoteInput,
} from "@/lib/validations/note";
import { withRateLimit } from "@/lib/rate-limit/actions";

export type NoteActionResult<T = unknown> =
  | { success: true; data: T }
  | { success: false; error: string };

export type NoteData = {
  id: string;
  title: string;
  content: string | null;
  isPinned: boolean;
  template: string | null;
  createdAt: string;
  updatedAt: string;
};

export async function getNotes(
  projectId: string,
  search?: string
): Promise<NoteActionResult<NoteData[]>> {
  try {
    const organizationId = await getOrganizationId();

    const project = await prisma.project.findFirst({
      where: { id: projectId, organizationId, deletedAt: null },
      select: { id: true },
    });

    if (!project) {
      return { success: false, error: "Project not found" };
    }

    const where: Prisma.NoteWhereInput = {
      projectId,
      organizationId,
      deletedAt: null,
    };

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { content: { contains: search, mode: "insensitive" } },
      ];
    }

    const notes = await prisma.note.findMany({
      where,
      select: {
        id: true,
        title: true,
        content: true,
        isPinned: true,
        template: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
    });

    const data: NoteData[] = notes.map((n) => ({
      ...n,
      createdAt: n.createdAt.toISOString(),
      updatedAt: n.updatedAt.toISOString(),
    }));

    return { success: true, data };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch notes";
    return { success: false, error: message };
  }
}

export async function getNote(id: string): Promise<NoteActionResult<NoteData>> {
  try {
    const organizationId = await getOrganizationId();

    const note = await prisma.note.findFirst({
      where: { id, organizationId, deletedAt: null },
    });

    if (!note) {
      return { success: false, error: "Note not found" };
    }

    return {
      success: true,
      data: {
        ...note,
        createdAt: note.createdAt.toISOString(),
        updatedAt: note.updatedAt.toISOString(),
      },
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch note";
    return { success: false, error: message };
  }
}

export async function createNote(
  input: CreateNoteInput
): Promise<NoteActionResult<{ id: string }>> {
  return withRateLimit("create", async () => {
    const userId = await getAuthenticatedUserId();
    const organizationId = await getOrganizationId();

    const parsed = CreateNoteSchema.safeParse(input);
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message);
    }

    const project = await prisma.project.findFirst({
      where: { id: parsed.data.projectId, organizationId, deletedAt: null },
      select: { id: true },
    });

    if (!project) {
      throw new Error("Project not found");
    }

    const note = await prisma.note.create({
      data: {
        title: parsed.data.title,
        content: parsed.data.content ?? null,
        template: parsed.data.template ?? null,
        projectId: parsed.data.projectId,
        userId,
        organizationId,
      },
      select: { id: true },
    });

    return note;
  }) as Promise<NoteActionResult<{ id: string }>>;
}

export async function updateNote(
  id: string,
  input: UpdateNoteInput
): Promise<NoteActionResult<{ id: string }>> {
  return withRateLimit("update", async () => {
    const organizationId = await getOrganizationId();

    const existing = await prisma.note.findFirst({
      where: { id, organizationId, deletedAt: null },
      select: { id: true },
    });

    if (!existing) {
      throw new Error("Note not found");
    }

    const parsed = UpdateNoteSchema.safeParse(input);
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message);
    }

    const note = await prisma.note.update({
      where: { id },
      data: parsed.data,
      select: { id: true },
    });

    return note;
  }) as Promise<NoteActionResult<{ id: string }>>;
}

export async function deleteNote(
  id: string
): Promise<NoteActionResult<{ id: string }>> {
  return withRateLimit("delete", async () => {
    const organizationId = await getOrganizationId();

    const existing = await prisma.note.findFirst({
      where: { id, organizationId, deletedAt: null },
      select: { id: true },
    });

    if (!existing) {
      throw new Error("Note not found");
    }

    const note = await prisma.note.update({
      where: { id },
      data: { deletedAt: new Date() },
      select: { id: true },
    });

    return note;
  }) as Promise<NoteActionResult<{ id: string }>>;
}

export async function togglePin(
  id: string
): Promise<NoteActionResult<{ id: string; isPinned: boolean }>> {
  return withRateLimit("update", async () => {
    const organizationId = await getOrganizationId();

    const existing = await prisma.note.findFirst({
      where: { id, organizationId, deletedAt: null },
      select: { id: true, isPinned: true },
    });

    if (!existing) {
      throw new Error("Note not found");
    }

    const note = await prisma.note.update({
      where: { id },
      data: { isPinned: !existing.isPinned },
      select: { id: true, isPinned: true },
    });

    return note;
  }) as Promise<NoteActionResult<{ id: string; isPinned: boolean }>>;
}
