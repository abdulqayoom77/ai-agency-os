"use server"

import { getOrganizationId } from "@/lib/auth/helpers"
import { prisma } from "@/lib/db/prisma"
import { withRateLimit } from "@/lib/rate-limit/actions"

export type SummarizeTarget = "note" | "project"

export type SaveSummaryResult =
  | { success: true; data: { noteId: string } }
  | { success: false; error: string }

export async function getContextForSummarization(
  target: SummarizeTarget,
  targetId: string
): Promise<{
  title: string
  content?: string
  tasks?: Array<{ title: string; status: string }>
  notes?: Array<{ title: string; content: string; createdAt: string }>
} | null> {
  try {
    const organizationId = await getOrganizationId()

    if (target === "note") {
      const note = await prisma.note.findFirst({
        where: { id: targetId, organizationId, deletedAt: null },
        select: {
          title: true,
          content: true,
          project: {
            select: {
              name: true,
              tasks: {
                select: { title: true, status: true },
                take: 10,
              },
            },
          },
        },
      })

      if (!note) return null

      return {
        title: note.title,
        content: note.content || undefined,
        tasks: note.project?.tasks,
      }
    }

    if (target === "project") {
      const project = await prisma.project.findFirst({
        where: { id: targetId, organizationId, deletedAt: null },
        select: {
          name: true,
          description: true,
          tasks: {
            select: { title: true, status: true },
            orderBy: { createdAt: "desc" },
            take: 20,
          },
          notes: {
            select: { title: true, content: true, createdAt: true },
            orderBy: { createdAt: "desc" },
            take: 5,
          },
        },
      })

      if (!project) return null

      return {
        title: project.name,
        content: project.description || undefined,
        tasks: project.tasks,
        notes: project.notes.map((n) => ({
          title: n.title,
          content: n.content || "",
          createdAt: n.createdAt.toISOString(),
        })),
      }
    }

    return null
  } catch {
    return null
  }
}

export async function saveSummary(
  target: SummarizeTarget,
  targetId: string,
  summary: string,
  title?: string
): Promise<SaveSummaryResult> {
  const result = await withRateLimit("create", async () => {
    const userId = await import("@/lib/auth/helpers").then((m) =>
      m.getAuthenticatedUserId()
    )
    const organizationId = await getOrganizationId()

    if (target === "note") {
      const note = await prisma.note.findFirst({
        where: { id: targetId, organizationId, deletedAt: null },
      })

      if (!note) {
        return { success: false as const, error: "Note not found" }
      }

      const updatedNote = await prisma.note.update({
        where: { id: targetId },
        data: { content: summary },
      })

      return { success: true as const, data: { noteId: updatedNote.id } }
    }

    if (target === "project") {
      const project = await prisma.project.findFirst({
        where: { id: targetId, organizationId, deletedAt: null },
      })

      if (!project) {
        return { success: false as const, error: "Project not found" }
      }

      const note = await prisma.note.create({
        data: {
          title: title || `Summary: ${project.name}`,
          content: summary,
          projectId: targetId,
          userId,
          organizationId,
        },
      })

      return { success: true as const, data: { noteId: note.id } }
    }

    return { success: false as const, error: "Invalid target" }
  })

  if (result.success) {
    return result.data as SaveSummaryResult
  }
  return { success: false, error: result.error }
}
