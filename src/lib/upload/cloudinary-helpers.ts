import { FILE_CONFIG, type CloudinaryResourceType } from "@/lib/config/files"

const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME ?? ""

export interface FileMetadata {
  publicId: string
  resourceType: CloudinaryResourceType
  format: string
  name: string
  mimeType: string
}

function buildUrl(
  publicId: string,
  resourceType: CloudinaryResourceType,
  transformations?: string,
  format?: string
): string {
  const base = `https://res.cloudinary.com/${CLOUD_NAME}/${resourceType}/upload`
  const tx = transformations ? `/${transformations}` : ""
  const ext = format ? `.${format}` : ""
  return `${base}${tx}/${publicId}${ext}`
}

export function getOriginalUrl(file: FileMetadata): string {
  return buildUrl(file.publicId, file.resourceType)
}

export function getThumbnailUrl(file: FileMetadata): string {
  if (file.resourceType !== "image") return getOriginalUrl(file)

  const { width, height } = FILE_CONFIG.thumbnail
  return buildUrl(
    file.publicId,
    file.resourceType,
    `c_fill,f_auto,h_${height},q_auto,w_${width}`,
    file.format
  )
}

export function getPreviewUrl(file: FileMetadata): string {
  if (file.resourceType === "image") {
    const { maxWidth } = FILE_CONFIG.preview
    return buildUrl(
      file.publicId,
      file.resourceType,
      `f_auto,q_auto,w_${maxWidth}`,
      file.format
    )
  }
  return getOriginalUrl(file)
}

function stripExtension(name: string, format: string): string {
  if (format && name.toLowerCase().endsWith(`.${format.toLowerCase()}`)) {
    return name.slice(0, -(format.length + 1))
  }
  return name
}

export function getDownloadUrl(file: FileMetadata): string {
  const baseName = stripExtension(file.name, file.format)
  const encodedName = encodeURIComponent(baseName)
  return buildUrl(
    file.publicId,
    file.resourceType,
    `fl_attachment:${encodedName}`,
    file.format
  )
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
