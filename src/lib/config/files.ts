export const FILE_CONFIG = {
  maxUploadSize: 200 * 1024 * 1024,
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
  "application/x-zip-compressed": "archive",
  "application/x-zip": "archive",
  "multipart/x-zip": "archive",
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

export const DANGEROUS_EXTENSIONS: readonly string[] = [
  ".exe", ".bat", ".cmd", ".sh", ".ps1", ".psm1", ".psd1",
  ".com", ".msc", ".vbs", ".vbe", ".js", ".jse", ".ws", ".wsh",
  ".scr", ".pif", ".application", ".gadget", ".msp", ".mst",
  ".cpl", ".inf", ".reg", ".rgs", ".sct", ".shb", ".shs",
  ".lnk", ".url", ".hta", ".cda", ".ade", ".adp", ".asx",
  ".bas", ".bgi", ".chm", ".class", ".cpl", ".crt", ".csh",
  ".der", ".fxp", ".grp", ".hlp", ".hpj", ".isp", ".its",
  ".jnlp", ".ksh", ".mad", ".maf", ".mag", ".mam", ".maq",
  ".mar", ".mas", ".mat", ".mau", ".mav", ".maw", ".mda",
  ".mdb", ".mde", ".mdw", ".mdz", ".msh", ".msh1", ".msh2",
  ".mshxml", ".msp", ".nsh", ".ops", ".osd", ".pcd", ".plg",
  ".prf", ".prg", ".printerexport", ".pub", ".py", ".pyc",
  ".pyo", ".rfu", ".scf", ".scp", ".sct", ".settingcontent-ms",
  ".shb", ".shs", ".tmp", ".vb", ".vba", ".vbs", ".vbe",
  ".vbscript", ".vsmacros", ".vsw", ".web", ".website", ".wsc",
  ".wsf", ".wsh", ".xll", ".xrm-ms",
]

export const EXTENSION_MIME_MAP: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".tiff": "image/tiff",
  ".tif": "image/tiff",
  ".bmp": "image/bmp",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".avi": "video/x-msvideo",
  ".mkv": "video/x-matroska",
  ".flv": "video/flash",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".m4a": "audio/mp4",
  ".aac": "audio/aac",
  ".flac": "audio/flac",
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".odt": "application/vnd.oasis.opendocument.text",
  ".ods": "application/vnd.oasis.opendocument.spreadsheet",
  ".odp": "application/vnd.oasis.opendocument.presentation",
  ".zip": "application/zip",
  ".rar": "application/x-rar-compressed",
  ".7z": "application/x-7z-compressed",
  ".gz": "application/gzip",
  ".tar": "application/x-tar",
  ".txt": "text/plain",
  ".csv": "text/csv",
  ".json": "application/json",
  ".xml": "application/xml",
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
}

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
