"use server"

import { getOrganizationId } from "@/lib/auth/helpers"
import { prisma } from "@/lib/db/prisma"

export type SearchEntityType = "task" | "project" | "client" | "note" | "knowledge"

export type SearchResult = {
  id: string
  type: SearchEntityType
  title: string
  description?: string
  url?: string
  createdAt: string
}

export type SearchFilters = {
  types?: SearchEntityType[]
  projectId?: string
  limit?: number
}

export async function searchWorkspace(
  query: string,
  filters?: SearchFilters
): Promise<SearchResult[]> {
  try {
    if (!query || query.trim().length === 0) return []

    const organizationId = await getOrganizationId()
    const types = filters?.types || ["task", "project", "client", "note", "knowledge"]
    const limit = filters?.limit || 20

    const results: SearchResult[] = []

    const searchQuery = query.trim()

    if (types.includes("task")) {
      const tasks = await prisma.task.findMany({
        where: {
          organizationId,
          deletedAt: null,
          ...(filters?.projectId ? { projectId: filters.projectId } : {}),
          OR: [
            { title: { contains: searchQuery, mode: "insensitive" } },
            { description: { contains: searchQuery, mode: "insensitive" } },
          ],
        },
        select: {
          id: true,
          title: true,
          description: true,
          projectId: true,
          createdAt: true,
        },
        take: limit,
      })

      results.push(
        ...tasks.map((t) => ({
          id: t.id,
          type: "task" as SearchEntityType,
          title: t.title,
          description: t.description || undefined,
          url: `/projects/${t.projectId}/tasks/${t.id}`,
          createdAt: t.createdAt.toISOString(),
        }))
      )
    }

    if (types.includes("project")) {
      const projects = await prisma.project.findMany({
        where: {
          organizationId,
          deletedAt: null,
          OR: [
            { name: { contains: searchQuery, mode: "insensitive" } },
            { description: { contains: searchQuery, mode: "insensitive" } },
          ],
        },
        select: {
          id: true,
          name: true,
          description: true,
          createdAt: true,
        },
        take: limit,
      })

      results.push(
        ...projects.map((p) => ({
          id: p.id,
          type: "project" as SearchEntityType,
          title: p.name,
          description: p.description || undefined,
          url: `/projects/${p.id}`,
          createdAt: p.createdAt.toISOString(),
        }))
      )
    }

    if (types.includes("client")) {
      const clients = await prisma.client.findMany({
        where: {
          organizationId,
          deletedAt: null,
          OR: [
            { name: { contains: searchQuery, mode: "insensitive" } },
            { company: { contains: searchQuery, mode: "insensitive" } },
            { email: { contains: searchQuery, mode: "insensitive" } },
          ],
        },
        select: {
          id: true,
          name: true,
          company: true,
          email: true,
          createdAt: true,
        },
        take: limit,
      })

      results.push(
        ...clients.map((c) => ({
          id: c.id,
          type: "client" as SearchEntityType,
          title: c.name || c.company || "Unknown",
          description: [c.company, c.email].filter(Boolean).join(" - "),
          url: `/clients/${c.id}`,
          createdAt: c.createdAt.toISOString(),
        }))
      )
    }

    if (types.includes("note")) {
      const notes = await prisma.note.findMany({
        where: {
          organizationId,
          deletedAt: null,
          ...(filters?.projectId ? { projectId: filters.projectId } : {}),
          OR: [
            { title: { contains: searchQuery, mode: "insensitive" } },
            { content: { contains: searchQuery, mode: "insensitive" } },
          ],
        },
        select: {
          id: true,
          title: true,
          content: true,
          projectId: true,
          createdAt: true,
        },
        take: limit,
      })

      results.push(
        ...notes.map((n) => ({
          id: n.id,
          type: "note" as SearchEntityType,
          title: n.title,
          description: n.content?.substring(0, 100),
          url: n.projectId ? `/projects/${n.projectId}/notes/${n.id}` : undefined,
          createdAt: n.createdAt.toISOString(),
        }))
      )
    }

    if (types.includes("knowledge")) {
      const articles = await prisma.knowledgeBase.findMany({
        where: {
          organizationId,
          OR: [
            { title: { contains: searchQuery, mode: "insensitive" } },
            { content: { contains: searchQuery, mode: "insensitive" } },
          ],
        },
        select: {
          id: true,
          title: true,
          content: true,
          createdAt: true,
        },
        take: limit,
      })

      results.push(
        ...articles.map((a) => ({
          id: a.id,
          type: "knowledge" as SearchEntityType,
          title: a.title,
          description: a.content?.substring(0, 100),
          url: `/knowledge/${a.id}`,
          createdAt: a.createdAt.toISOString(),
        }))
      )
    }

    return results
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit)
  } catch {
    return []
  }
}
