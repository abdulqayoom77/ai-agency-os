"use client"

import { ExternalLinkIcon, DownloadIcon, FileIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { FileData } from "@/lib/files/actions"
import { getFileIcon, getFileTypeStyle } from "@/lib/upload/cloudinary-helpers"
import type { FileMetadata } from "@/lib/upload/cloudinary-helpers"
import { FILE_TYPE_ICONS, formatFileSize, triggerDownload } from "./file-preview-utils"

export function UnsupportedPreview({
  file,
  downloadUrl,
  onOpenExternal,
}: {
  file: FileData
  downloadUrl: string
  onOpenExternal: () => void
}) {
  const metadata: FileMetadata = {
    publicId: file.publicId,
    resourceType: file.resourceType as FileMetadata["resourceType"],
    format: file.format,
    name: file.name,
    mimeType: file.mimeType,
  }
  const iconType = getFileIcon(metadata)
  const style = getFileTypeStyle(iconType)
  const IconComponent = FILE_TYPE_ICONS[iconType as keyof typeof FILE_TYPE_ICONS] ?? FileIcon

  return (
    <div className="flex flex-col items-center justify-center h-full gap-6">
      <div className={`size-20 rounded-2xl ${style.bg} ${style.darkBg} flex items-center justify-center`}>
        <IconComponent className={`size-10 ${style.iconColor} ${style.darkIconColor}`} />
      </div>
      <div className="text-center space-y-2">
        <p className="text-sm font-medium text-foreground">{file.name}</p>
        <p className="text-xs text-muted-foreground">
          {file.mimeType} · {formatFileSize(file.size)}
        </p>
      </div>
      <p className="text-xs text-muted-foreground/60 text-center max-w-sm">
        Preview is not available for this file type. Download it to view.
      </p>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={onOpenExternal}>
          <ExternalLinkIcon className="mr-2 size-4" />
          Open
        </Button>
        <Button size="sm" onClick={() => triggerDownload(downloadUrl, file.name)}>
          <DownloadIcon className="mr-2 size-4" />
          Download
        </Button>
      </div>
    </div>
  )
}
