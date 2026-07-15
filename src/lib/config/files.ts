export const FILE_CONFIG = {
  maxUploadSize: 50 * 1024 * 1024,
  cloudinaryFolder: "ai-agency-os",
  thumbnail: { width: 400, height: 400 },
  preview: { maxWidth: 1200 },
} as const

export const CLOUDINARY_RESOURCE_TYPES = {
  image: "image",
  video: "video",
  raw: "raw",
} as const

export type CloudinaryResourceType =
  (typeof CLOUDINARY_RESOURCE_TYPES)[keyof typeof CLOUDINARY_RESOURCE_TYPES]

export const FILE_CATEGORIES = {
  image: "image",
  video: "video",
  audio: "audio",
  pdf: "pdf",
  office: "office",
  archive: "archive",
  text: "text",
  other: "other",
} as const

export type FileCategory = (typeof FILE_CATEGORIES)[keyof typeof FILE_CATEGORIES]

export const MIME_CATEGORY_MAP: Record<string, FileCategory> = {
  "image/jpeg": "image",
  "image/png": "image",
  "image/gif": "image",
  "image/webp": "image",
  "image/svg+xml": "image",
  "image/tiff": "image",
  "image/bmp": "image",
  "video/mp4": "video",
  "video/webm": "video",
  "video/quicktime": "video",
  "video/x-msvideo": "video",
  "video/x-matroska": "video",
  "video/flash": "video",
  "audio/mpeg": "audio",
  "audio/wav": "audio",
  "audio/ogg": "audio",
  "audio/mp4": "audio",
  "audio/aac": "audio",
  "audio/flac": "audio",
  "application/pdf": "pdf",
  "application/msword": "office",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "office",
  "application/vnd.ms-excel": "office",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "office",
  "application/vnd.ms-powerpoint": "office",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "office",
  "application/vnd.oasis.opendocument.text": "office",
  "application/vnd.oasis.opendocument.spreadsheet": "office",
  "application/vnd.oasis.opendocument.presentation": "office",
  "application/zip": "archive",
  "application/x-rar-compressed": "archive",
  "application/vnd.rar": "archive",
  "application/x-7z-compressed": "archive",
  "application/gzip": "archive",
  "application/x-tar": "archive",
  "text/plain": "text",
  "text/csv": "text",
  "text/json": "text",
  "application/json": "text",
  "text/xml": "text",
  "application/xml": "text",
  "text/html": "text",
  "text/css": "text",
  "text/javascript": "text",
}

export const ALLOWED_MIME_TYPES: readonly string[] = Object.keys(MIME_CATEGORY_MAP)

export function getFileCategory(mimeType: string): FileCategory {
  return MIME_CATEGORY_MAP[mimeType] ?? "other"
}

export function getResourceType(mimeType: string): CloudinaryResourceType {
  if (mimeType.startsWith("image/")) return "image"
  if (mimeType.startsWith("video/")) return "video"
  if (mimeType.startsWith("audio/")) return "video"
  if (mimeType === "application/pdf") return "image"
  return "raw"
}
