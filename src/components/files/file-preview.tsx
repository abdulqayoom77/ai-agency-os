"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import {
  XIcon,
  DownloadIcon,
  ZoomInIcon,
  ZoomOutIcon,
  MaximizeIcon,
  StretchHorizontalIcon,
  FileIcon,
  ExternalLinkIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import type { FileData } from "@/lib/files/actions"
import {
  getFileIcon,
  getFileTypeStyle,
} from "@/lib/upload/cloudinary-helpers"
import type { FileMetadata } from "@/lib/upload/cloudinary-helpers"
import { formatFileSize, FILE_TYPE_ICONS } from "./file-preview-utils"
import { ImageViewer } from "./image-viewer"
import { PdfViewer, type PdfViewerHandle } from "./pdf-viewer"
import { TextViewer } from "./text-viewer"
import { VideoViewer } from "./video-viewer"
import { AudioViewer } from "./audio-viewer"
import { UnsupportedPreview } from "./unsupported-preview"

function FilePreview({
  file,
  open,
  onClose,
}: {
  file: FileData | null
  open: boolean
  onClose: () => void
}) {
  const [zoom, setZoom] = useState(100)
  const fitRef = useRef<PdfViewerHandle | null>(null)

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => { if (e.key === "Escape") onClose() },
    [onClose]
  )

  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => setZoom(100), 0)
    document.addEventListener("keydown", handleKeyDown)
    return () => { clearTimeout(timer); document.removeEventListener("keydown", handleKeyDown) }
  }, [open, handleKeyDown])

  if (!file) return null

  const metadata: FileMetadata = {
    publicId: file.publicId,
    resourceType: file.resourceType as FileMetadata["resourceType"],
    format: file.format,
    name: file.name,
    mimeType: file.mimeType,
  }

  const isImage = file.type === "image"
  const isPdf = file.mimeType === "application/pdf"
  const isVideo = file.mimeType.startsWith("video/")
  const isAudio = file.mimeType.startsWith("audio/")
  const isText = file.mimeType.startsWith("text/") || file.mimeType === "application/json" || file.mimeType === "application/xml"

  const previewUrl = file.previewUrl
  const downloadUrl = file.downloadUrl
  const cleanName = file.name.replace(/\.[^.]+$/, "")

  const iconType = getFileIcon(metadata)
  const style = getFileTypeStyle(iconType)
  const IconComponent = FILE_TYPE_ICONS[iconType as keyof typeof FILE_TYPE_ICONS] ?? FileIcon

  const canZoom = isImage || isPdf
  const showContent = isImage || isPdf || isVideo || isAudio || isText

  function handleOpenExternal() { window.open(previewUrl, "_blank") }
  function handleDownload() {
    if (!file) return
    fetch(downloadUrl)
      .then((r) => { if (!r.ok) throw new Error(`Download failed: ${r.status}`); return r.blob() })
      .then((blob) => {
        const blobUrl = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = blobUrl
        a.download = file.name
        a.style.display = "none"
        document.body.appendChild(a)
        a.click()
        setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(blobUrl) }, 100)
      })
      .catch(() => { window.open(downloadUrl, "_blank") })
  }

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="p-0 gap-0 overflow-hidden
        w-[calc(100vw-1rem)] h-[calc(100vh-2rem)]
        sm:w-[calc(100vw-2rem)] sm:h-[calc(100vh-2rem)]
        lg:w-[95vw] lg:h-[90vh]
        max-w-none max-h-none rounded-xl"
      >
        <DialogTitle className="sr-only">{cleanName}</DialogTitle>

        <div className="flex flex-col h-full bg-background">
          {/* Header */}
          <div className="flex items-center gap-2 border-b border-border/50 px-3 py-2 sm:px-4 sm:py-2.5 shrink-0 bg-background/95 backdrop-blur">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className={`size-8 rounded-lg ${style.bg} ${style.darkBg} flex items-center justify-center shrink-0`}>
                <IconComponent className={`size-4 ${style.iconColor} ${style.darkIconColor}`} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium truncate">{cleanName}</p>
                <div className="flex items-center gap-1.5">
                  <span className={`rounded-[3px] ${style.badge} ${style.darkBadge} px-1 py-px text-[9px] font-semibold uppercase`}>
                    {style.label}
                  </span>
                  <span className="text-[10px] text-muted-foreground/50 hidden xs:inline">
                    {formatFileSize(file.size)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-0.5 shrink-0 ml-2">
              {canZoom && (
                <>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => setZoom((z) => Math.max(z - 10, 25))} title="Zoom out (-)">
                    <ZoomOutIcon className="size-3.5" />
                  </Button>
                  <span className="text-[10px] text-muted-foreground font-mono min-w-[32px] text-center tabular-nums hidden xs:inline-block">
                    {zoom}%
                  </span>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => setZoom((z) => Math.min(z + 10, 500))} title="Zoom in (+)">
                    <ZoomInIcon className="size-3.5" />
                  </Button>
                  {isPdf && (
                    <>
                      <div className="w-px h-4 bg-border/50 mx-1 hidden sm:block" />
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 hidden sm:inline-flex" onClick={() => fitRef.current?.fitWidth()} title="Fit width">
                        <StretchHorizontalIcon className="size-3.5" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 hidden sm:inline-flex" onClick={() => fitRef.current?.fitPage()} title="Fit page">
                        <MaximizeIcon className="size-3.5" />
                      </Button>
                    </>
                  )}
                  <div className="w-px h-4 bg-border/50 mx-1" />
                </>
              )}
              <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={handleOpenExternal} title="Open in new tab">
                <ExternalLinkIcon className="size-3.5" />
              </Button>
              <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="Download" onClick={handleDownload}>
                <DownloadIcon className="size-3.5" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose} className="h-7 w-7 p-0 ml-1" title="Close (Esc)">
                <XIcon className="size-3.5" />
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-h-0">
            {showContent ? (
              isImage ? <ImageViewer url={previewUrl} name={file.name} />
              : isPdf ? <PdfViewer ref={fitRef} url={previewUrl} onOpenExternal={handleOpenExternal} zoom={zoom} onZoomChange={setZoom} />
              : isVideo ? <VideoViewer url={previewUrl} />
              : isAudio ? <AudioViewer url={previewUrl} name={file.name} />
              : isText ? <TextViewer key={previewUrl} url={previewUrl} mimeType={file.mimeType} />
              : null
            ) : (
              <UnsupportedPreview file={file} downloadUrl={downloadUrl} onOpenExternal={handleOpenExternal} />
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export { FilePreview }
