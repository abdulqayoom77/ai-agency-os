import type { CloudinaryResourceType } from "@/lib/config/files"

export interface FileMetadata {
  publicId: string
  resourceType: CloudinaryResourceType
  format: string
  name: string
  mimeType: string
}

export function getFileIcon(file: FileMetadata): string {
  const cat = file.mimeType
  if (cat.startsWith("image/")) return "image"
  if (cat.startsWith("video/")) return "video"
  if (cat.startsWith("audio/")) return "audio"
  if (cat === "application/pdf") return "pdf"
  if (
    cat.includes("word") ||
    cat.includes("document") ||
    cat.includes("opendocument.text")
  )
    return "doc"
  if (
    cat.includes("sheet") ||
    cat.includes("excel") ||
    cat.includes("opendocument.spreadsheet")
  )
    return "sheet"
  if (
    cat.includes("presentation") ||
    cat.includes("powerpoint") ||
    cat.includes("opendocument.presentation")
  )
    return "presentation"
  if (
    cat.includes("zip") ||
    cat.includes("rar") ||
    cat.includes("7z") ||
    cat.includes("tar") ||
    cat.includes("gzip") ||
    cat.includes("compressed")
  )
    return "archive"
  if (cat.startsWith("text/")) return "text"
  return "file"
}

export type FileTypeKey =
  | "image"
  | "pdf"
  | "video"
  | "audio"
  | "doc"
  | "sheet"
  | "presentation"
  | "archive"
  | "text"
  | "file"

export interface FileTypeStyle {
  bg: string
  darkBg: string
  iconColor: string
  darkIconColor: string
  badge: string
  darkBadge: string
  border: string
  darkBorder: string
  label: string
}

export const FILE_TYPE_STYLES: Record<FileTypeKey, FileTypeStyle> = {
  image: {
    bg: "",
    darkBg: "",
    iconColor: "text-muted-foreground/30",
    darkIconColor: "text-muted-foreground/30",
    badge: "",
    darkBadge: "",
    border: "",
    darkBorder: "",
    label: "Image",
  },
  pdf: {
    bg: "bg-red-50",
    darkBg: "dark:bg-red-950/20",
    iconColor: "text-red-400",
    darkIconColor: "dark:text-red-400",
    badge: "bg-red-100 text-red-700",
    darkBadge: "dark:bg-red-900/30 dark:text-red-400",
    border: "border-l-red-400",
    darkBorder: "dark:border-l-red-400",
    label: "PDF",
  },
  video: {
    bg: "bg-purple-50",
    darkBg: "dark:bg-purple-950/20",
    iconColor: "text-purple-400",
    darkIconColor: "dark:text-purple-400",
    badge: "bg-purple-100 text-purple-700",
    darkBadge: "dark:bg-purple-900/30 dark:text-purple-400",
    border: "border-l-purple-400",
    darkBorder: "dark:border-l-purple-400",
    label: "Video",
  },
  audio: {
    bg: "bg-blue-50",
    darkBg: "dark:bg-blue-950/20",
    iconColor: "text-blue-400",
    darkIconColor: "dark:text-blue-400",
    badge: "bg-blue-100 text-blue-700",
    darkBadge: "dark:bg-blue-900/30 dark:text-blue-400",
    border: "border-l-blue-400",
    darkBorder: "dark:border-l-blue-400",
    label: "Audio",
  },
  doc: {
    bg: "bg-blue-50",
    darkBg: "dark:bg-blue-950/20",
    iconColor: "text-blue-500",
    darkIconColor: "dark:text-blue-400",
    badge: "bg-blue-100 text-blue-700",
    darkBadge: "dark:bg-blue-900/30 dark:text-blue-400",
    border: "border-l-blue-500",
    darkBorder: "dark:border-l-blue-400",
    label: "DOC",
  },
  sheet: {
    bg: "bg-green-50",
    darkBg: "dark:bg-green-950/20",
    iconColor: "text-green-500",
    darkIconColor: "dark:text-green-400",
    badge: "bg-green-100 text-green-700",
    darkBadge: "dark:bg-green-900/30 dark:text-green-400",
    border: "border-l-green-500",
    darkBorder: "dark:border-l-green-400",
    label: "Sheet",
  },
  presentation: {
    bg: "bg-orange-50",
    darkBg: "dark:bg-orange-950/20",
    iconColor: "text-orange-500",
    darkIconColor: "dark:text-orange-400",
    badge: "bg-orange-100 text-orange-700",
    darkBadge: "dark:bg-orange-900/30 dark:text-orange-400",
    border: "border-l-orange-500",
    darkBorder: "dark:border-l-orange-400",
    label: "PPT",
  },
  archive: {
    bg: "bg-amber-50",
    darkBg: "dark:bg-amber-950/20",
    iconColor: "text-amber-500",
    darkIconColor: "dark:text-amber-400",
    badge: "bg-amber-100 text-amber-700",
    darkBadge: "dark:bg-amber-900/30 dark:text-amber-400",
    border: "border-l-amber-500",
    darkBorder: "dark:border-l-amber-400",
    label: "ZIP",
  },
  text: {
    bg: "bg-emerald-50",
    darkBg: "dark:bg-emerald-950/20",
    iconColor: "text-emerald-500",
    darkIconColor: "dark:text-emerald-400",
    badge: "bg-emerald-100 text-emerald-700",
    darkBadge: "dark:bg-emerald-900/30 dark:text-emerald-400",
    border: "border-l-emerald-500",
    darkBorder: "dark:border-l-emerald-400",
    label: "TXT",
  },
  file: {
    bg: "bg-muted/30",
    darkBg: "dark:bg-muted/30",
    iconColor: "text-muted-foreground/30",
    darkIconColor: "text-muted-foreground/30",
    badge: "bg-muted text-muted-foreground",
    darkBadge: "dark:bg-muted dark:text-muted-foreground",
    border: "border-l-muted-foreground/30",
    darkBorder: "dark:border-l-muted-foreground/30",
    label: "File",
  },
}

export function getFileTypeStyle(iconType: string): FileTypeStyle {
  return FILE_TYPE_STYLES[iconType as FileTypeKey] ?? FILE_TYPE_STYLES.file
}

export function getFileTypeFromMime(mimeType: string): FileTypeKey {
  if (mimeType.startsWith("image/")) return "image"
  if (mimeType.startsWith("video/")) return "video"
  if (mimeType.startsWith("audio/")) return "audio"
  if (mimeType === "application/pdf") return "pdf"
  if (
    mimeType.includes("word") ||
    mimeType.includes("document") ||
    mimeType.includes("opendocument.text")
  )
    return "doc"
  if (
    mimeType.includes("sheet") ||
    mimeType.includes("excel") ||
    mimeType.includes("opendocument.spreadsheet")
  )
    return "sheet"
  if (
    mimeType.includes("presentation") ||
    mimeType.includes("powerpoint") ||
    mimeType.includes("opendocument.presentation")
  )
    return "presentation"
  if (
    mimeType.includes("zip") ||
    mimeType.includes("rar") ||
    mimeType.includes("7z") ||
    mimeType.includes("tar") ||
    mimeType.includes("gzip") ||
    mimeType.includes("compressed")
  )
    return "archive"
  if (mimeType.startsWith("text/")) return "text"
  return "file"
}

export type FilterCategory = "all" | "image" | "pdf" | "document" | "video" | "audio" | "other"

export function matchesFilterCategory(mimeType: string, category: FilterCategory): boolean {
  if (category === "all") return true
  const fileType = getFileTypeFromMime(mimeType)
  switch (category) {
    case "image":
      return fileType === "image"
    case "pdf":
      return fileType === "pdf"
    case "document":
      return ["doc", "sheet", "presentation"].includes(fileType)
    case "video":
      return fileType === "video"
    case "audio":
      return fileType === "audio"
    case "other":
      return ["archive", "text", "file"].includes(fileType)
    default:
      return true
  }
}
