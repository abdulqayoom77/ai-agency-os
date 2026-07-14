"use server"

import { getAuthenticatedUserId } from "@/lib/auth/helpers"
import { prisma } from "@/lib/db/prisma"
import { uploadToCloudinary, deleteFromCloudinary } from "@/lib/upload/cloudinary"
import { withRateLimit } from "@/lib/rate-limit/actions"
import { getFileCategory } from "@/lib/validations/files"

export type FileActionResult<T = unknown> =
  | { success: true; data: T }
  | { success: false; error: string }

export type FileData = {
  id: string
  name: string
  url: string
  publicId: string
  type: string
  mimeType: string
  size: number
  folder: string
  createdAt: string
}

export async function getFiles(
  search?: string,
  type?: "image" | "document",
  folder?: string
): Promise<FileActionResult<FileData[]>> {
  try {
    const userId = await getAuthenticatedUserId()

    const where: Record<string, unknown> = {
      userId,
      deletedAt: null,
    }

    if (type) {
      where.type = type
    }

    if (folder) {
      where.folder = folder
    }

    if (search) {
      where.name = { contains: search, mode: "insensitive" }
    }

    const files = await prisma.file.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 100,
    })

    const data: FileData[] = files.map((f) => ({
      id: f.id,
      name: f.name,
      url: f.url,
      publicId: f.publicId,
      type: f.type,
      mimeType: f.mimeType,
      size: f.size,
      folder: f.folder,
      createdAt: f.createdAt.toISOString(),
    }))

    return { success: true, data }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch files"
    return { success: false, error: message }
  }
}

const ALLOWED_TYPES = [
  "image/jpeg", "image/png", "image/gif", "image/webp", "image/svg+xml",
  "application/pdf", "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain", "text/csv",
]

export async function uploadFile(
  formData: FormData
): Promise<FileActionResult<FileData>> {
  return withRateLimit("create", async () => {
    const userId = await getAuthenticatedUserId()

    const file = formData.get("file") as File | null
    const folder = (formData.get("folder") as string) || "general"

    if (!file) {
      throw new Error("No file provided")
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      throw new Error("File type not allowed")
    }

    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      throw new Error("File must be less than 10MB")
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const category = getFileCategory(file.type)
    const timestamp = Date.now()
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_")
    const filename = `${safeName.replace(/\.[^.]+$/, "")}_${timestamp}`

    const result = await uploadToCloudinary(buffer, folder, filename, file.type)

    const dbFile = await prisma.file.create({
      data: {
        name: file.name,
        url: result.url,
        publicId: result.publicId,
        type: category,
        mimeType: file.type,
        size: file.size,
        folder,
        userId,
      },
    })

    return {
      id: dbFile.id,
      name: dbFile.name,
      url: dbFile.url,
      publicId: dbFile.publicId,
      type: dbFile.type,
      mimeType: dbFile.mimeType,
      size: dbFile.size,
      folder: dbFile.folder,
      createdAt: dbFile.createdAt.toISOString(),
    }
  })
}

export async function deleteFile(
  id: string
): Promise<FileActionResult<void>> {
  return withRateLimit("delete", async () => {
    const userId = await getAuthenticatedUserId()

    const file = await prisma.file.findFirst({
      where: { id, userId, deletedAt: null },
    })

    if (!file) {
      throw new Error("File not found")
    }

    const resourceType = file.type === "image" ? "image" : "raw"
    await deleteFromCloudinary(file.publicId, resourceType as "image" | "raw")

    await prisma.file.delete({ where: { id } })
  })
}
