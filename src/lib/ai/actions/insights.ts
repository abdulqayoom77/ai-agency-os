"use server"

import { getOrganizationId } from "@/lib/auth/helpers"
import { prisma } from "@/lib/db/prisma"

export type InsightType =
  | "tasks"
  | "projects"
  | "clients"
  | "notes"
  | "knowledge"

export type WorkspaceInsights = {
  summary: string
  tasks: {
    total: number
    todo: number
    inProgress: number
    done: number
    overdue: number
    highPriority: number
  }
  projects: {
    total: number
    active: number
    completed: number
  }
  clients: {
    total: number
    active: number
  }
  notes: {
    total: number
  }
  knowledge: {
    total: number
  }
  insights: Array<{
    type: "warning" | "info" | "success" | "alert"
    title: string
    description: string
  }>
}

export async function getWorkspaceInsights(): Promise<WorkspaceInsights | null> {
  try {
    const organizationId = await getOrganizationId()

    const [tasks, projects, clients, notes, knowledge] = await Promise.all([
      prisma.task.findMany({
        where: { organizationId, deletedAt: null },
        select: {
          status: true,
          priority: true,
          dueDate: true,
        },
      }),
      prisma.project.findMany({
        where: { organizationId, deletedAt: null },
        select: { status: true },
      }),
      prisma.client.findMany({
        where: { organizationId, deletedAt: null },
        select: { id: true },
      }),
      prisma.note.findMany({
        where: { organizationId, deletedAt: null },
        select: { id: true },
      }),
      prisma.knowledgeBase.findMany({
        where: { organizationId },
        select: { id: true },
      }),
    ])

    const now = new Date()

    const taskStats = {
      total: tasks.length,
      todo: tasks.filter((t) => t.status === "TODO").length,
      inProgress: tasks.filter((t) => t.status === "IN_PROGRESS").length,
      done: tasks.filter((t) => t.status === "DONE").length,
      overdue: tasks.filter(
        (t) =>
          t.dueDate &&
          new Date(t.dueDate) < now &&
          t.status !== "DONE"
      ).length,
      highPriority: tasks.filter(
        (t) =>
          (t.priority === "HIGH" || t.priority === "URGENT") &&
          t.status !== "DONE"
      ).length,
    }

    const projectStats = {
      total: projects.length,
      active: projects.filter((p) => p.status === "ACTIVE").length,
      completed: projects.filter((p) => p.status === "COMPLETED").length,
    }

    const clientStats = {
      total: clients.length,
      active: projectStats.active,
    }

    const insights: WorkspaceInsights["insights"] = []

    if (taskStats.overdue > 0) {
      insights.push({
        type: "alert",
        title: `${taskStats.overdue} overdue task${taskStats.overdue === 1 ? "" : "s"}`,
        description:
          "Review and update or reschedule overdue tasks to keep projects on track.",
      })
    }

    if (taskStats.highPriority > 0) {
      insights.push({
        type: "warning",
        title: `${taskStats.highPriority} high-priority task${taskStats.highPriority === 1 ? "" : "s"}`,
        description:
          "Focus on high-priority items to ensure critical deadlines are met.",
      })
    }

    if (taskStats.todo > taskStats.inProgress * 3 && taskStats.todo > 5) {
      insights.push({
        type: "info",
        title: "Task backlog growing",
        description:
          "Consider breaking down large tasks or prioritizing what to start next.",
      })
    }

    if (taskStats.done > 0 && taskStats.total > 0) {
      const completionRate = Math.round((taskStats.done / taskStats.total) * 100)
      insights.push({
        type: "success",
        title: `${completionRate}% task completion rate`,
        description: `${taskStats.done} of ${taskStats.total} tasks completed.`,
      })
    }

    if (projectStats.active > 0 && taskStats.inProgress === 0) {
      insights.push({
        type: "info",
        title: "No tasks in progress",
        description:
          "Active projects have no tasks being worked on. Consider starting some.",
      })
    }

    if (clientStats.total === 0) {
      insights.push({
        type: "info",
        title: "No clients yet",
        description: "Add clients to better organize your projects and tasks.",
      })
    }

    if (knowledge.length === 0) {
      insights.push({
        type: "info",
        title: "Knowledge base is empty",
        description:
          "Add articles to help AI understand your agency's processes and style.",
      })
    }

    const summary = [
      `${taskStats.total} tasks`,
      `${projectStats.total} projects`,
      `${clientStats.total} clients`,
      `${notes.length} notes`,
    ].join(", ")

    return {
      summary,
      tasks: taskStats,
      projects: projectStats,
      clients: clientStats,
      notes: { total: notes.length },
      knowledge: { total: knowledge.length },
      insights,
    }
  } catch {
    return null
  }
}
