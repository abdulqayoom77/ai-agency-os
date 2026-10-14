"use server"

import { getOrganizationId } from "@/lib/auth/helpers"
import { prisma } from "@/lib/db/prisma"
import { withRateLimit } from "@/lib/rate-limit/actions"

export type DraftTarget = "project" | "client"

export type DraftType =
  | "email"
  | "proposal"
  | "social_post"
  | "meeting_notes"
  | "report"
  | "custom"

export type SaveDraftResult =
  | { success: true; data: { noteId: string } }
  | { success: false; error: string }

export async function getContextForDrafting(
  target: DraftTarget,
  targetId: string
): Promise<{
  title: string
  description?: string
  client?: { name: string; company?: string; email?: string }
  tasks?: Array<{ title: string; status: string; priority: string }>
  knowledgeBase?: Array<{ title: string; content: string }>
} | null> {
  try {
    const organizationId = await getOrganizationId()

    if (target === "project") {
      const project = await prisma.project.findFirst({
        where: { id: targetId, organizationId, deletedAt: null },
        include: {
          client: {
            select: { name: true, company: true, email: true },
          },
        },
      })

      if (!project) return null

      const tasks = await prisma.task.findMany({
        where: { projectId: targetId, deletedAt: null },
        select: { title: true, status: true, priority: true },
        take: 15,
      })

      const knowledgeBase = await prisma.knowledgeBase.findMany({
        where: { organizationId },
        select: { title: true, content: true },
        take: 3,
      })

      return {
        title: project.name,
        description: project.description || undefined,
        client: project.client
          ? {
              name: project.client.name,
              company: project.client.company || undefined,
              email: project.client.email || undefined,
            }
          : undefined,
        tasks,
        knowledgeBase: knowledgeBase.map((kb) => ({
          title: kb.title,
          content: kb.content || "",
        })),
      }
    }

    if (target === "client") {
      const client = await prisma.client.findFirst({
        where: { id: targetId, organizationId, deletedAt: null },
        select: {
          name: true,
          company: true,
          email: true,
          projects: {
            select: { name: true, description: true },
            take: 3,
          },
        },
      })

      if (!client) return null

      const knowledgeBase = await prisma.knowledgeBase.findMany({
        where: { organizationId },
        select: { title: true, content: true },
        take: 3,
      })

      return {
        title: client.name || client.company || "Client",
        description: client.projects?.[0]?.description || undefined,
        client: {
          name: client.name,
          company: client.company || undefined,
          email: client.email || undefined,
        },
        knowledgeBase: knowledgeBase.map((kb) => ({
          title: kb.title,
          content: kb.content || "",
        })),
      }
    }

    return null
  } catch {
    return null
  }
}

export async function saveDraft(
  target: DraftTarget,
  targetId: string,
  draft: string,
  title: string
): Promise<SaveDraftResult> {
  const result = await withRateLimit("create", async () => {
    const userId = await import("@/lib/auth/helpers").then((m) =>
      m.getAuthenticatedUserId()
    )
    const organizationId = await getOrganizationId()

    if (target === "project") {
      const project = await prisma.project.findFirst({
        where: { id: targetId, organizationId, deletedAt: null },
      })

      if (!project) {
        return { success: false as const, error: "Project not found" }
      }

      const note = await prisma.note.create({
        data: {
          title,
          content: draft,
          projectId: targetId,
          userId,
          organizationId,
        },
      })

      return { success: true as const, data: { noteId: note.id } }
    }

    if (target === "client") {
      const client = await prisma.client.findFirst({
        where: { id: targetId, organizationId, deletedAt: null },
        include: {
          projects: {
            select: { id: true },
            take: 1,
          },
        },
      })

      if (!client) {
        return { success: false as const, error: "Client not found" }
      }

      const projectId = client.projects?.[0]?.id

      if (!projectId) {
        return { success: false as const, error: "Client has no projects" }
      }

      const note = await prisma.note.create({
        data: {
          title,
          content: draft,
          projectId,
          userId,
          organizationId,
        },
      })

      return { success: true as const, data: { noteId: note.id } }
    }

    return { success: false as const, error: "Invalid target" }
  })

  if (result.success) {
    return result.data as SaveDraftResult
  }
  return { success: false, error: result.error }
}
