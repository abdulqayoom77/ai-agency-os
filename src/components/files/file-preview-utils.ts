import {
  FileTextIcon,
  MusicIcon,
  FileIcon,
  FilmIcon,
  ArchiveIcon,
  FileSpreadsheetIcon,
  PresentationIcon,
} from "lucide-react"

export function normalizeFileName(name: string): string {
  return name.replace(/\.[^.]+$/, "")
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
}

export function triggerDownload(url: string, filename: string) {
  fetch(url)
    .then((r) => {
      if (!r.ok) throw new Error(`Download failed: ${r.status}`)
      return r.blob()
    })
    .then((blob) => {
      const blobUrl = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = blobUrl
      a.download = filename
      a.style.display = "none"
      document.body.appendChild(a)
      a.click()
      setTimeout(() => {
        document.body.removeChild(a)
        URL.revokeObjectURL(blobUrl)
      }, 100)
    })
    .catch(() => {
      window.open(url, "_blank")
    })
}

export const FILE_TYPE_ICONS = {
  image: FileIcon,
  pdf: FileTextIcon,
  video: FilmIcon,
  audio: MusicIcon,
  doc: FileTextIcon,
  sheet: FileSpreadsheetIcon,
  presentation: PresentationIcon,
  archive: ArchiveIcon,
  text: FileIcon,
  file: FileIcon,
} as const
