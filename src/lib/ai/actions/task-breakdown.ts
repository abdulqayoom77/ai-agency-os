"use server"

import { getAuthenticatedUserId, getOrganizationId } from "@/lib/auth/helpers"
import { prisma } from "@/lib/db/prisma"
import { withRateLimit } from "@/lib/rate-limit/actions"

export type AITaskBreakdownItem = {
  title: string
  description?: string
  priority: "URGENT" | "HIGH" | "MEDIUM" | "LOW"
  estimatedEffort?: string
  reasoning?: string
}

export type AITaskBreakdownResult = {
  milestones: Array<{
    name: string
    tasks: AITaskBreakdownItem[]
  }>
}

export type SaveBreakdownResult = {
  success: true
  data: { taskCount: number; project_id: string }
} | {
  success: false
  error: string
}

export async function saveTaskBreakdown(
  projectId: string,
  breakdown: AITaskBreakdownResult
): Promise<SaveBreakdownResult> {
  const result = await withRateLimit("create", async () => {
    const userId = await getAuthenticatedUserId()
    const organizationId = await getOrganizationId()

    const project = await prisma.project.findFirst({
      where: { id: projectId, organizationId, deletedAt: null },
    })

    if (!project) {
      return { success: false, error: "Project not found" }
    }

    let taskCount = 0

    for (const milestone of breakdown.milestones) {
      for (const item of milestone.tasks) {
        await prisma.task.create({
          data: {
            title: item.title,
            description: item.description || null,
            status: "TODO",
            priority: item.priority,
            projectId,
            userId,
            organizationId,
          },
        })
        taskCount++
      }
    }

    return { success: true, data: { taskCount, project_id: projectId } }
  })

  if (result.success) {
    return result.data as SaveBreakdownResult
  }
  return { success: false, error: result.error }
}

export async function getContextForBreakdown(
  projectId: string
): Promise<{
  client?: { name: string; company?: string }
  project: { name: string; description?: string; organizationId: string }
  existingTasks: Array<{ title: string; status: string; priority: string }>
  knowledgeBase: Array<{ title: string; content: string }>
} | null> {
  try {
    const project = await prisma.project.findFirst({
      where: { id: projectId, deletedAt: null },
      include: {
        client: { select: { name: true, company: true } },
      },
    })

    if (!project) return null

    const existingTasks = await prisma.task.findMany({
      where: { projectId, deletedAt: null },
      select: { title: true, status: true, priority: true },
      take: 10,
    })

    const knowledgeBase = await prisma.knowledgeBase.findMany({
      where: { organizationId: project.organizationId },
      select: { title: true, content: true },
      take: 3,
    })

    return {
      client: project.client
        ? {
            name: project.client.name,
            company: project.client.company || undefined,
          }
        : undefined,
      project: {
        name: project.name,
        description: project.description || undefined,
        organizationId: project.organizationId,
      },
      existingTasks,
      knowledgeBase: knowledgeBase.map((kb) => ({
        title: kb.title,
        content: kb.content || "",
      })),
    }
  } catch {
    return null
  }
}
