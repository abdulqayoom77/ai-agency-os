import { z } from "zod/v4"

export const MAX_FILE_SIZE = 10 * 1024 * 1024

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/svg+xml",
] as const

export const ALLOWED_DOCUMENT_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/csv",
] as const

export const ALLOWED_FILE_TYPES = [
  ...ALLOWED_IMAGE_TYPES,
  ...ALLOWED_DOCUMENT_TYPES,
] as const

export type AllowedFileType = (typeof ALLOWED_FILE_TYPES)[number]

export const uploadFileSchema = z.object({
  name: z.string().min(1).max(255),
  type: z.enum(["image", "document"]),
  mimeType: z.enum(ALLOWED_FILE_TYPES),
  size: z.number().max(MAX_FILE_SIZE),
})

export const fileFilterSchema = z.object({
  search: z.string().optional(),
  type: z.enum(["image", "document"]).optional(),
})

export function getFileCategory(mimeType: string): "image" | "document" {
  if (mimeType.startsWith("image/")) return "image"
  return "document"
}
