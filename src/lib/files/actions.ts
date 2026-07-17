"use server"

import { getAuthenticatedUserId, getOrganizationId } from "@/lib/auth/helpers"
import { prisma } from "@/lib/db/prisma"
import { uploadToCloudinary, deleteFromCloudinary, generateCloudinaryDownloadUrl, generateCloudinaryPreviewUrl } from "@/lib/upload/cloudinary"
import { withRateLimit } from "@/lib/rate-limit/actions"
import {
  getFileCategory,
  FILE_CONFIG,
  ALLOWED_MIME_TYPES,
  DANGEROUS_EXTENSIONS,
  EXTENSION_MIME_MAP,
} from "@/lib/config/files"
import type { CloudinaryResourceType } from "@/lib/config/files"

export type FileActionResult<T = unknown> =
  | { success: true; data: T }
  | { success: false; error: string }

export type FileData = {
  id: string
  name: string
  url: string
  previewUrl: string
  publicId: string
  type: string
  resourceType: string
  format: string
  mimeType: string
  size: number
  folder: string
  createdAt: string
  downloadUrl: string
}

export async function getFiles(
  search?: string,
  type?: "image" | "document",
  folder?: string
): Promise<FileActionResult<FileData[]>> {
  try {
    const organizationId = await getOrganizationId()

    const where: Record<string, unknown> = {
      organizationId,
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
      previewUrl: generateCloudinaryPreviewUrl(
        f.publicId,
        f.resourceType as CloudinaryResourceType,
        f.format
      ),
      publicId: f.publicId,
      type: f.type,
      resourceType: f.resourceType,
      format: f.format,
      mimeType: f.mimeType,
      size: f.size,
      folder: f.folder,
      createdAt: f.createdAt.toISOString(),
      downloadUrl: generateCloudinaryDownloadUrl(
        f.publicId,
        f.resourceType as CloudinaryResourceType,
        f.format
      ),
    }))

    return { success: true, data }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch files"
    return { success: false, error: message }
  }
}

export async function uploadFile(
  formData: FormData
): Promise<FileActionResult<FileData>> {
  try {
    const userId = await getAuthenticatedUserId()
    const organizationId = await getOrganizationId()

    const file = formData.get("file") as File | null
    const folder = (formData.get("folder") as string) || "general"

    if (!file) {
      throw new Error("No file provided")
    }

    if (file.size === 0) {
      throw new Error("File is empty")
    }

    const ext = "." + file.name.split(".").pop()?.toLowerCase()
    if (DANGEROUS_EXTENSIONS.includes(ext)) {
      throw new Error(`File type not allowed: ${ext}`)
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      const expectedMime = EXTENSION_MIME_MAP[ext as string]
      if (expectedMime && expectedMime === file.type) {
        // MIME type matches extension — still blocked by allowlist, reject
      } else if (expectedMime) {
        throw new Error(`File type not allowed: ${file.type}. Expected ${expectedMime}`)
      } else {
        throw new Error(`File type not allowed: ${file.type}`)
      }
    }

    if (file.size > FILE_CONFIG.maxUploadSize) {
      throw new Error(`File must be less than ${Math.round(FILE_CONFIG.maxUploadSize / (1024 * 1024))}MB`)
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const category = getFileCategory(file.type)
    const publicId = `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`

    const result = await uploadToCloudinary(buffer, folder, publicId, file.type)

    if (!result.url || !result.publicId) {
      throw new Error("Cloudinary upload returned incomplete data: " + JSON.stringify(result))
    }

    const dbFile = await prisma.file.create({
      data: {
        name: file.name,
        url: result.url,
        publicId: result.publicId,
        type: category,
        resourceType: result.resourceType,
        format: result.format,
        mimeType: file.type,
        size: file.size,
        folder,
        userId,
        organizationId,
      },
    })

    return {
      success: true,
      data: {
        id: dbFile.id,
        name: dbFile.name,
        url: dbFile.url,
        previewUrl: generateCloudinaryPreviewUrl(
          dbFile.publicId,
          dbFile.resourceType as CloudinaryResourceType,
          dbFile.format
        ),
        publicId: dbFile.publicId,
        type: dbFile.type,
        resourceType: dbFile.resourceType,
        format: dbFile.format,
        mimeType: dbFile.mimeType,
        size: dbFile.size,
        folder: dbFile.folder,
        createdAt: dbFile.createdAt.toISOString(),
        downloadUrl: generateCloudinaryDownloadUrl(
          dbFile.publicId,
          dbFile.resourceType as CloudinaryResourceType,
          dbFile.format
        ),
      },
    }
  } catch (error) {
    console.error("[uploadFile] failed:", error)
    const message =
      error instanceof Error
        ? error.message
        : typeof error === "string"
          ? error
          : JSON.stringify(error)
    return { success: false, error: message }
  }
}

export async function registerUploadedFile(data: {
  name: string
  url: string
  publicId: string
  resourceType: string
  format: string
  mimeType: string
  size: number
  folder: string
}): Promise<FileActionResult<FileData>> {
  try {
    const userId = await getAuthenticatedUserId()
    const organizationId = await getOrganizationId()
    const category = getFileCategory(data.mimeType)

    const dbFile = await prisma.file.create({
      data: {
        name: data.name,
        url: data.url,
        publicId: data.publicId,
        type: category,
        resourceType: data.resourceType,
        format: data.format,
        mimeType: data.mimeType,
        size: data.size,
        folder: data.folder,
        userId,
        organizationId,
      },
    })

    return {
      success: true,
      data: {
        id: dbFile.id,
        name: dbFile.name,
        url: dbFile.url,
        previewUrl: generateCloudinaryPreviewUrl(
          dbFile.publicId,
          dbFile.resourceType as CloudinaryResourceType,
          dbFile.format
        ),
        publicId: dbFile.publicId,
        type: dbFile.type,
        resourceType: dbFile.resourceType,
        format: dbFile.format,
        mimeType: dbFile.mimeType,
        size: dbFile.size,
        folder: dbFile.folder,
        createdAt: dbFile.createdAt.toISOString(),
        downloadUrl: generateCloudinaryDownloadUrl(
          dbFile.publicId,
          dbFile.resourceType as CloudinaryResourceType,
          dbFile.format
        ),
      },
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to register file"
    return { success: false, error: message }
  }
}

export async function deleteFile(
  id: string
): Promise<FileActionResult<void>> {
  return withRateLimit("delete", async () => {
    const organizationId = await getOrganizationId()

    const file = await prisma.file.findFirst({
      where: { id, organizationId, deletedAt: null },
    })

    if (!file) {
      throw new Error("File not found")
    }

    await deleteFromCloudinary(
      file.publicId,
      file.resourceType as CloudinaryResourceType
    )

    await prisma.file.delete({ where: { id } })
  })
}

export async function renameFile(
  id: string,
  newName: string
): Promise<FileActionResult<FileData>> {
  return withRateLimit("update", async () => {
    const organizationId = await getOrganizationId()

    const trimmed = newName.trim()
    if (!trimmed) {
      throw new Error("File name cannot be empty")
    }

    const file = await prisma.file.findFirst({
      where: { id, organizationId, deletedAt: null },
    })

    if (!file) {
      throw new Error("File not found")
    }

    const updated = await prisma.file.update({
      where: { id },
      data: { name: trimmed },
    })

    return {
      id: updated.id,
      name: updated.name,
      url: updated.url,
      previewUrl: generateCloudinaryPreviewUrl(
        updated.publicId,
        updated.resourceType as CloudinaryResourceType,
        updated.format
      ),
      publicId: updated.publicId,
      type: updated.type,
      resourceType: updated.resourceType,
      format: updated.format,
      mimeType: updated.mimeType,
      size: updated.size,
      folder: updated.folder,
      createdAt: updated.createdAt.toISOString(),
      downloadUrl: generateCloudinaryDownloadUrl(
        updated.publicId,
        updated.resourceType as CloudinaryResourceType,
        updated.format
      ),
    }
  })
}
