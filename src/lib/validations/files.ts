import { z } from "zod/v4"
import {
  FILE_CONFIG,
  ALLOWED_MIME_TYPES,
  getFileCategory,
  getResourceType,
} from "@/lib/config/files"

export const MAX_FILE_SIZE = FILE_CONFIG.maxUploadSize

export const ALLOWED_FILE_TYPES = ALLOWED_MIME_TYPES

export type AllowedFileType = (typeof ALLOWED_FILE_TYPES)[number]

export const uploadFileSchema = z.object({
  name: z.string().min(1).max(255),
  type: z.enum(["image", "document"]),
  mimeType: z.enum(ALLOWED_MIME_TYPES as unknown as [string, ...string[]]),
  size: z.number().max(MAX_FILE_SIZE),
})

export const fileFilterSchema = z.object({
  search: z.string().optional(),
  type: z.enum(["image", "document"]).optional(),
})

export { getFileCategory, getResourceType }
