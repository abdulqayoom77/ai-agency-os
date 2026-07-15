"use client"

import { useEffect, useState, useRef } from "react"
import {
  XIcon,
  DownloadIcon,
  FileTextIcon,
  MusicIcon,
  ExternalLinkIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { FileData } from "@/lib/files/actions"
import {
  getPreviewUrl,
  getDownloadUrl,
  getOriginalUrl,
} from "@/lib/upload/cloudinary-helpers"
import type { FileMetadata } from "@/lib/upload/cloudinary-helpers"

function PdfViewer({ url }: { url: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    const iframe = iframeRef.current
    if (!iframe) return

    function handleError() {
      if (!cancelled) setError(true)
    }

    iframe.addEventListener("error", handleError)
    return () => {
      cancelled = true
      iframe.removeEventListener("error", handleError)
    }
  }, [url])

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <FileTextIcon className="size-12 text-muted-foreground/30 mb-4" />
        <p className="text-sm text-muted-foreground mb-4">Unable to render PDF</p>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm">
            <ExternalLinkIcon className="mr-2 size-4" />
            Open in new tab
          </Button>
        </a>
      </div>
    )
  }

  return (
    <iframe
      ref={iframeRef}
      src={url}
      className="w-full h-full border-0"
      title="PDF Preview"
    />
  )
}

function VideoPlayer({ url }: { url: string }) {
  return (
    <div className="flex items-center justify-center h-full bg-black">
      <video
        src={url}
        controls
        className="max-w-full max-h-full"
        preload="metadata"
      >
        <track kind="captions" />
        Your browser does not support video playback.
      </video>
    </div>
  )
}

function AudioPlayer({ url, name }: { url: string; name: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4">
      <MusicIcon className="size-16 text-muted-foreground/30" />
      <p className="text-sm text-muted-foreground">{name}</p>
      <audio src={url} controls className="w-full max-w-md" preload="metadata">
        Your browser does not support audio playback.
      </audio>
    </div>
  )
}

function FilePreview({
  file,
  open,
  onClose,
}: {
  file: FileData | null
  open: boolean
  onClose: () => void
}) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(() => setMounted(true))
      return () => cancelAnimationFrame(id)
    } else {
      const timer = setTimeout(() => setMounted(false), 0)
      return () => clearTimeout(timer)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleKey)
    return () => {
      document.removeEventListener("keydown", handleKey)
    }
  }, [open, onClose])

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

  const previewUrl = getPreviewUrl(metadata)
  const downloadUrl = getDownloadUrl(metadata)

  return (
    <div
      className="fixed inset-0 z-50"
      style={{ pointerEvents: open ? "auto" : "none" }}
    >
      <div
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <div
        className={`absolute inset-y-0 right-0 w-full max-w-2xl bg-background shadow-xl border-l border-border/50 overflow-hidden transition-transform duration-300 ease-out will-change-transform ${
          mounted ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border/50 bg-background/95 backdrop-blur px-6 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <h2 className="text-lg font-semibold truncate">{file.name}</h2>
          </div>
          <div className="flex items-center gap-2">
            <a href={downloadUrl}>
              <Button variant="ghost" size="sm">
                <DownloadIcon className="size-4" />
              </Button>
            </a>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <XIcon className="size-4" />
            </Button>
          </div>
        </div>

        <div className="h-[calc(100vh-65px)]">
          {isImage ? (
            <div className="p-6 h-full overflow-auto">
              <div className="rounded-lg overflow-hidden border border-border/50">
                <img src={previewUrl} alt={file.name} className="w-full" />
              </div>
            </div>
          ) : isPdf ? (
            <PdfViewer url={previewUrl} />
          ) : isVideo ? (
            <VideoPlayer url={getOriginalUrl(metadata)} />
          ) : isAudio ? (
            <AudioPlayer url={getOriginalUrl(metadata)} name={file.name} />
          ) : (
            <div className="flex flex-col items-center justify-center h-full">
              <FileTextIcon className="size-12 text-muted-foreground/30 mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                Preview not available
              </p>
              <p className="text-xs text-muted-foreground/60 mb-4">
                {file.name}
              </p>
              <a href={downloadUrl}>
                <Button variant="outline" size="sm">
                  <DownloadIcon className="mr-2 size-4" />
                  Download
                </Button>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export { FilePreview }
