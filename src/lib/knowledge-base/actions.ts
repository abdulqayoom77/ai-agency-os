"use server"

import { type Prisma } from "@/generated/prisma/client"
import { getAuthenticatedUserId, getOrganizationId } from "@/lib/auth/helpers"
import { prisma } from "@/lib/db/prisma"
import {
  createKnowledgeBaseSchema,
  updateKnowledgeBaseSchema,
  type CreateKnowledgeBaseInput,
  type UpdateKnowledgeBaseInput,
} from "@/lib/validations/knowledge-base"
import { withRateLimit } from "@/lib/rate-limit/actions"

export type KnowledgeBaseActionResult<T = unknown> =
  | { success: true; data: T }
  | { success: false; error: string }

export type KnowledgeBaseData = {
  id: string
  title: string
  content: string | null
  category: string
  tags: string[]
  attachments: { url: string; name: string; size: number }[] | null
  isPinned: boolean
  projectIds: string[]
  createdAt: string
  updatedAt: string
}

export async function getKnowledgeBaseItems(
  search?: string,
  category?: string,
  tag?: string
): Promise<KnowledgeBaseActionResult<KnowledgeBaseData[]>> {
  try {
    const organizationId = await getOrganizationId()

    const where: Prisma.KnowledgeBaseWhereInput = {
      organizationId,
      deletedAt: null,
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { content: { contains: search, mode: "insensitive" } },
        { tags: { has: search } },
      ]
    }

    if (category) {
      where.category = category
    }

    if (tag) {
      where.tags = { has: tag }
    }

    const items = await prisma.knowledgeBase.findMany({
      where,
      select: {
        id: true,
        title: true,
        content: true,
        category: true,
        tags: true,
        attachments: true,
        isPinned: true,
        createdAt: true,
        updatedAt: true,
        projects: {
          select: { projectId: true },
        },
      },
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
    })

    const data: KnowledgeBaseData[] = items.map((item) => ({
      id: item.id,
      title: item.title,
      content: item.content,
      category: item.category,
      tags: item.tags,
      attachments: item.attachments as { url: string; name: string; size: number }[] | null,
      isPinned: item.isPinned,
      projectIds: item.projects.map((p) => p.projectId),
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
    }))

    return { success: true, data }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch knowledge base"
    return { success: false, error: message }
  }
}

export async function getKnowledgeBaseItem(
  id: string
): Promise<KnowledgeBaseActionResult<KnowledgeBaseData>> {
  try {
    const organizationId = await getOrganizationId()

    const item = await prisma.knowledgeBase.findFirst({
      where: { id, organizationId, deletedAt: null },
      select: {
        id: true,
        title: true,
        content: true,
        category: true,
        tags: true,
        attachments: true,
        isPinned: true,
        createdAt: true,
        updatedAt: true,
        projects: {
          select: { projectId: true },
        },
      },
    })

    if (!item) {
      return { success: false, error: "Article not found" }
    }

    const data: KnowledgeBaseData = {
      id: item.id,
      title: item.title,
      content: item.content,
      category: item.category,
      tags: item.tags,
      attachments: item.attachments as { url: string; name: string; size: number }[] | null,
      isPinned: item.isPinned,
      projectIds: item.projects.map((p) => p.projectId),
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
    }

    return { success: true, data }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch article"
    return { success: false, error: message }
  }
}

export async function createKnowledgeBaseItem(
  input: CreateKnowledgeBaseInput
): Promise<KnowledgeBaseActionResult<{ id: string }>> {
  return withRateLimit("create", async () => {
    const userId = await getAuthenticatedUserId()
    const organizationId = await getOrganizationId()

    const parsed = createKnowledgeBaseSchema.safeParse(input)
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message)
    }

    const item = await prisma.knowledgeBase.create({
      data: {
        title: parsed.data.title,
        content: parsed.data.content ?? null,
        category: parsed.data.category,
        tags: parsed.data.tags ?? [],
        attachments: parsed.data.attachments ?? undefined,
        userId,
        organizationId,
      },
      select: { id: true },
    })

    return item
  }) as Promise<KnowledgeBaseActionResult<{ id: string }>>
}

export async function updateKnowledgeBaseItem(
  id: string,
  input: UpdateKnowledgeBaseInput
): Promise<KnowledgeBaseActionResult<{ id: string }>> {
  return withRateLimit("update", async () => {
    const organizationId = await getOrganizationId()

    const existing = await prisma.knowledgeBase.findFirst({
      where: { id, organizationId, deletedAt: null },
      select: { id: true },
    })

    if (!existing) {
      throw new Error("Article not found")
    }

    const parsed = updateKnowledgeBaseSchema.safeParse(input)
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message)
    }

    const item = await prisma.knowledgeBase.update({
      where: { id },
      data: {
        ...(parsed.data.title !== undefined && { title: parsed.data.title }),
        ...(parsed.data.content !== undefined && { content: parsed.data.content ?? null }),
        ...(parsed.data.category !== undefined && { category: parsed.data.category }),
        ...(parsed.data.tags !== undefined && { tags: parsed.data.tags }),
        ...(parsed.data.attachments !== undefined && { attachments: parsed.data.attachments ?? undefined }),
      },
      select: { id: true },
    })

    return item
  }) as Promise<KnowledgeBaseActionResult<{ id: string }>>
}

export async function deleteKnowledgeBaseItem(
  id: string
): Promise<KnowledgeBaseActionResult<{ id: string }>> {
  return withRateLimit("delete", async () => {
    const organizationId = await getOrganizationId()

    const existing = await prisma.knowledgeBase.findFirst({
      where: { id, organizationId, deletedAt: null },
      select: { id: true },
    })

    if (!existing) {
      throw new Error("Article not found")
    }

    await prisma.knowledgeBase.update({
      where: { id },
      data: { deletedAt: new Date() },
    })

    return { id }
  }) as Promise<KnowledgeBaseActionResult<{ id: string }>>
}

export async function toggleKnowledgeBasePin(
  id: string
): Promise<KnowledgeBaseActionResult<{ id: string; isPinned: boolean }>> {
  return withRateLimit("update", async () => {
    const organizationId = await getOrganizationId()

    const existing = await prisma.knowledgeBase.findFirst({
      where: { id, organizationId, deletedAt: null },
      select: { id: true, isPinned: true },
    })

    if (!existing) {
      throw new Error("Article not found")
    }

    const item = await prisma.knowledgeBase.update({
      where: { id },
      data: { isPinned: !existing.isPinned },
      select: { id: true, isPinned: true },
    })

    return item
  }) as Promise<KnowledgeBaseActionResult<{ id: string; isPinned: boolean }>>
}

export async function linkToProject(
  knowledgeBaseId: string,
  projectId: string
): Promise<KnowledgeBaseActionResult<{ id: string }>> {
  return withRateLimit("update", async () => {
    const organizationId = await getOrganizationId()

    const item = await prisma.knowledgeBase.findFirst({
      where: { id: knowledgeBaseId, organizationId, deletedAt: null },
      select: { id: true },
    })

    if (!item) {
      throw new Error("Article not found")
    }

    const project = await prisma.project.findFirst({
      where: { id: projectId, organizationId, deletedAt: null },
      select: { id: true },
    })

    if (!project) {
      throw new Error("Project not found")
    }

    const existing = await prisma.projectKnowledgeBase.findUnique({
      where: { knowledgeBaseId_projectId: { knowledgeBaseId, projectId } },
    })

    if (existing) {
      return { id: existing.id }
    }

    const link = await prisma.projectKnowledgeBase.create({
      data: { knowledgeBaseId, projectId },
      select: { id: true },
    })

    return link
  }) as Promise<KnowledgeBaseActionResult<{ id: string }>>
}

export async function unlinkFromProject(
  knowledgeBaseId: string,
  projectId: string
): Promise<KnowledgeBaseActionResult<{ id: string }>> {
  return withRateLimit("update", async () => {
    const organizationId = await getOrganizationId()

    const item = await prisma.knowledgeBase.findFirst({
      where: { id: knowledgeBaseId, organizationId, deletedAt: null },
      select: { id: true },
    })

    if (!item) {
      throw new Error("Article not found")
    }

    const link = await prisma.projectKnowledgeBase.findUnique({
      where: { knowledgeBaseId_projectId: { knowledgeBaseId, projectId } },
    })

    if (!link) {
      throw new Error("Link not found")
    }

    await prisma.projectKnowledgeBase.delete({
      where: { id: link.id },
    })

    return { id: link.id }
  }) as Promise<KnowledgeBaseActionResult<{ id: string }>>
}

export async function uploadKBAttachment(
  formData: FormData
): Promise<KnowledgeBaseActionResult<{ url: string; name: string; size: number; publicId: string }>> {
  try {
    const userId = await getAuthenticatedUserId()

    const file = formData.get("file") as File | null
    if (!file) {
      return { success: false, error: "No file provided" }
    }

    if (!file.type.startsWith("image/")) {
      return { success: false, error: "Only images are allowed" }
    }

    const maxSize = 50 * 1024 * 1024
    if (file.size > maxSize) {
      return { success: false, error: "File must be less than 50MB" }
    }

    const { uploadToCloudinary } = await import("@/lib/upload/cloudinary")

    const buffer = Buffer.from(await file.arrayBuffer())
    const timestamp = Date.now()
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_")
    const filename = `kb_${userId}_${safeName.replace(/\.[^.]+$/, "")}_${timestamp}`

    const result = await uploadToCloudinary(buffer, "knowledge-base", filename, file.type)

    return {
      success: true,
      data: {
        url: result.url,
        name: file.name,
        size: file.size,
        publicId: result.publicId,
      },
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to upload attachment"
    return { success: false, error: message }
  }
}
