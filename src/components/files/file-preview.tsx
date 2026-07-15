"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import {
  XIcon,
  DownloadIcon,
  FileTextIcon,
  MusicIcon,
  ExternalLinkIcon,
  ZoomInIcon,
  ZoomOutIcon,
  MaximizeIcon,
  StretchHorizontalIcon,
  RotateCcwIcon,
  FileIcon,
  FilmIcon,
  ArchiveIcon,
  FileSpreadsheetIcon,
  PresentationIcon,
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

function normalizeFileName(name: string): string {
  return name.replace(/\.[^.]+$/, "")
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
}

function triggerDownload(url: string, filename: string) {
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

const FILE_TYPE_ICONS = {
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

function ImageViewer({ url, name }: { url: string; name: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [zoom, setZoom] = useState(100)
  const [imgSize, setImgSize] = useState({ naturalWidth: 0, naturalHeight: 0 })
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 })
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef({ x: 0, y: 0, offsetX: 0, offsetY: 0 })
  const lastTouchDist = useRef(0)
  const lastTouchCenter = useRef({ x: 0, y: 0 })
  const containerScrollRef = useRef({ scrollLeft: 0, scrollTop: 0 })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const obs = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) {
        setContainerSize({ width: entry.contentRect.width, height: entry.contentRect.height })
      }
    })
    obs.observe(container)
    return () => obs.disconnect()
  }, [])

  const scale = zoom / 100
  const scaledWidth = imgSize.naturalWidth * scale
  const scaledHeight = imgSize.naturalHeight * scale

  const fitWidthZoom = containerSize.width > 0 && imgSize.naturalWidth > 0
    ? (containerSize.width / imgSize.naturalWidth) * 100
    : 100
  const fitHeightZoom = containerSize.height > 0 && imgSize.naturalHeight > 0
    ? (containerSize.height / imgSize.naturalHeight) * 100
    : 100
  const fitScreenZoom = Math.min(fitWidthZoom, fitHeightZoom)

  const handleWheel = useCallback((e: WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault()
      const delta = e.deltaY > 0 ? -10 : 10
      setZoom((prev) => Math.max(10, Math.min(500, prev + delta)))
    }
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    container.addEventListener("wheel", handleWheel, { passive: false })
    return () => container.removeEventListener("wheel", handleWheel)
  }, [handleWheel])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return
    setIsDragging(true)
    dragStart.current = { x: e.clientX, y: e.clientY, offsetX: offset.x, offsetY: offset.y }
    e.preventDefault()
  }, [offset])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return
    const dx = e.clientX - dragStart.current.x
    const dy = e.clientY - dragStart.current.y
    setOffset({ x: dragStart.current.offsetX + dx, y: dragStart.current.offsetY + dy })
  }, [isDragging])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX
      const dy = e.touches[0].clientY - e.touches[1].clientY
      lastTouchDist.current = Math.sqrt(dx * dx + dy * dy)
      lastTouchCenter.current = {
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
      }
    } else if (e.touches.length === 1) {
      setIsDragging(true)
      dragStart.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        offsetX: offset.x,
        offsetY: offset.y,
      }
    }
  }, [offset])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      e.preventDefault()
      const dx = e.touches[0].clientX - e.touches[1].clientX
      const dy = e.touches[0].clientY - e.touches[1].clientY
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (lastTouchDist.current > 0) {
        const ratio = dist / lastTouchDist.current
        setZoom((prev) => Math.max(10, Math.min(500, prev * ratio)))
      }
      lastTouchDist.current = dist
    } else if (e.touches.length === 1 && isDragging) {
      const dx = e.touches[0].clientX - dragStart.current.x
      const dy = e.touches[0].clientY - dragStart.current.y
      setOffset({ x: dragStart.current.offsetX + dx, y: dragStart.current.offsetY + dy })
    }
  }, [isDragging])

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false)
    lastTouchDist.current = 0
  }, [])

  function handleFitWidth() {
    setZoom(Math.round(fitWidthZoom))
    setOffset({ x: 0, y: 0 })
  }

  function handleFitHeight() {
    setZoom(Math.round(fitHeightZoom))
    setOffset({ x: 0, y: 0 })
  }

  function handleFitScreen() {
    setZoom(Math.round(fitScreenZoom))
    setOffset({ x: 0, y: 0 })
  }

  function handleActualSize() {
    setZoom(100)
    setOffset({ x: 0, y: 0 })
  }

  function handleReset() {
    setZoom(Math.round(fitScreenZoom))
    setOffset({ x: 0, y: 0 })
  }

  const scrollable = scaledWidth > containerSize.width || scaledHeight > containerSize.height

  return (
    <div className="relative w-full h-full overflow-hidden bg-muted/5 select-none">
      <div
        ref={containerRef}
        className="w-full h-full overflow-auto"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ cursor: isDragging ? "grabbing" : (scrollable ? "grab" : "default") }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: scaledWidth <= containerSize.width ? "center" : "flex-start",
            alignItems: scaledHeight <= containerSize.height ? "center" : "flex-start",
            minWidth: scaledWidth <= containerSize.width ? "100%" : scaledWidth,
            minHeight: scaledHeight <= containerSize.height ? "100%" : scaledHeight,
            padding: "16px",
            transform: `translate(${offset.x}px, ${offset.y}px)`,
          }}
        >
          <img
            ref={imgRef}
            src={url}
            alt={name}
            draggable={false}
            onLoad={(e) => {
              const img = e.currentTarget
              setImgSize({ naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight })
              if (zoom === 100 && imgSize.naturalWidth === 0) {
                const containerW = containerRef.current?.clientWidth ?? 0
                if (containerW > 0 && img.naturalWidth > containerW) {
                  setZoom(Math.round((containerW / img.naturalWidth) * 100))
                }
              }
            }}
            style={{
              width: scaledWidth,
              height: scaledHeight,
              objectFit: "contain",
              borderRadius: "4px",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-background/90 backdrop-blur border border-border/50 rounded-lg px-2 py-1 shadow-lg">
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => setZoom((z) => Math.max(10, z - 10))} title="Zoom out">
          <ZoomOutIcon className="size-3" />
        </Button>
        <span className="text-[10px] font-mono min-w-[36px] text-center text-muted-foreground">{zoom}%</span>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => setZoom((z) => Math.min(500, z + 10))} title="Zoom in">
          <ZoomInIcon className="size-3" />
        </Button>
        <div className="w-px h-3 bg-border/50 mx-0.5" />
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={handleFitWidth} title="Fit width">
          <StretchHorizontalIcon className="size-3" />
        </Button>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={handleFitHeight} title="Fit height">
          <MaximizeIcon className="size-3" />
        </Button>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={handleFitScreen} title="Fit screen">
          <MaximizeIcon className="size-3" />
        </Button>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={handleActualSize} title="Actual size (100%)">
          <span className="text-[8px] font-bold">1:1</span>
        </Button>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={handleReset} title="Reset">
          <RotateCcwIcon className="size-3" />
        </Button>
      </div>
    </div>
  )
}

function PdfViewer({
  url,
  onOpenExternal,
  zoom,
  fitMode,
  onZoomChange,
}: {
  url: string
  onOpenExternal: () => void
  zoom: number
  fitMode: "width" | "page"
  onZoomChange?: (zoom: number) => void
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pdfRef = useRef<any>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderTaskRef = useRef<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [pageCount, setPageCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const fitModeRef = useRef<"width" | "page">(fitMode)
  const zoomRef = useRef(zoom)

  const renderPage = useCallback(async (pageNum: number, scale: number) => {
    const pdf = pdfRef.current
    const canvas = canvasRef.current
    if (!pdf || !canvas) return

    const page = await pdf.getPage(pageNum)
    const viewport = page.getViewport({ scale })

    canvas.width = viewport.width
    canvas.height = viewport.height

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    if (renderTaskRef.current) {
      renderTaskRef.current.cancel()
      renderTaskRef.current = null
    }

    const renderTask = page.render({ canvasContext: ctx, viewport })
    renderTaskRef.current = renderTask

    try {
      await renderTask.promise
    } catch {
      // render cancelled
    }
  }, [])

  const calculateScale = useCallback(async (zoomLevel: number, pageNum: number) => {
    const pdf = pdfRef.current
    const container = containerRef.current
    if (!pdf || !container) return 1

    const page = await pdf.getPage(pageNum)
    const unscaledViewport = page.getViewport({ scale: 1 })
    const containerRect = container.getBoundingClientRect()
    const fitWidth = containerRect.width / unscaledViewport.width
    const fitPage = Math.min(
      containerRect.width / unscaledViewport.width,
      containerRect.height / unscaledViewport.height
    )
    const baseScale = fitModeRef.current === "width" ? fitWidth : fitPage
    return baseScale * (zoomLevel / 100)
  }, [])

  const loadPdf = useCallback(async (pdfUrl: string) => {
    try {
      const pdfjsLib = await import("pdfjs-dist")
      pdfjsLib.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`

      const loadingTask = pdfjsLib.getDocument(pdfUrl)
      const pdf = await loadingTask.promise
      pdfRef.current = pdf
      setPageCount(pdf.numPages)
      setCurrentPage(1)
      setLoading(false)

      const scale = await calculateScale(zoomRef.current, 1)
      await renderPage(1, scale)
    } catch {
      setError(true)
      setLoading(false)
    }
  }, [calculateScale, renderPage])

  useEffect(() => {
    let cancelled = false
    const timer = setTimeout(() => {
      if (!cancelled) {
        void loadPdf(url)
      }
    }, 0)
    return () => {
      cancelled = true
      clearTimeout(timer)
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel()
      }
    }
  }, [url, loadPdf])

  useEffect(() => {
    fitModeRef.current = fitMode
    if (!loading && !error && pdfRef.current) {
      calculateScale(zoomRef.current, currentPage).then((scale) => {
        renderPage(currentPage, scale)
      })
    }
  }, [fitMode]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    zoomRef.current = zoom
    if (!loading && !error && pdfRef.current) {
      calculateScale(zoom, currentPage).then((scale) => {
        renderPage(currentPage, scale)
      })
    }
  }, [zoom]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    async function handleWheel(e: WheelEvent) {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()

      const delta = e.deltaY > 0 ? -5 : 5
      const newZoom = Math.max(25, Math.min(500, zoomRef.current + delta))
      zoomRef.current = newZoom
      onZoomChange?.(newZoom)

      const scale = await calculateScale(newZoom, currentPage)
      await renderPage(currentPage, scale)
    }

    container.addEventListener("wheel", handleWheel, { passive: false })
    return () => container.removeEventListener("wheel", handleWheel)
  }, [currentPage, calculateScale, renderPage, onZoomChange])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault()
        handlePageChange(currentPage - 1)
      } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault()
        handlePageChange(currentPage + 1)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [currentPage, pageCount]) // eslint-disable-line react-hooks/exhaustive-deps

  async function handlePageChange(page: number) {
    if (page < 1 || page > pageCount) return
    setCurrentPage(page)
    const scale = await calculateScale(zoomRef.current, page)
    await renderPage(page, scale)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-pulse text-sm text-muted-foreground">Loading PDF...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <FileTextIcon className="size-16 text-muted-foreground/20" />
        <p className="text-sm text-muted-foreground">Unable to render PDF</p>
        <Button variant="outline" size="sm" onClick={onOpenExternal}>
          <ExternalLinkIcon className="mr-2 size-4" />
          Open in new tab
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div
        ref={containerRef}
        className="flex-1 overflow-auto flex justify-center bg-muted/5 p-4"
      >
        <canvas ref={canvasRef} className="shadow-lg rounded" />
      </div>
      {pageCount > 1 && (
        <div className="flex items-center justify-center gap-2 border-t border-border/50 px-3 py-1.5 text-xs text-muted-foreground shrink-0">
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage <= 1}
          >
            ‹
          </Button>
          <span>
            Page {currentPage} of {pageCount}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage >= pageCount}
          >
            ›
          </Button>
        </div>
      )}
    </div>
  )
}

function TextViewer({ url, mimeType }: { url: string; mimeType: string }) {
  const [content, setContent] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.text()
      })
      .then((text) => {
        if (!cancelled) {
          setContent(text)
          setLoading(false)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true)
          setLoading(false)
        }
      })
    return () => { cancelled = true }
  }, [url])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-pulse text-sm text-muted-foreground">Loading...</div>
      </div>
    )
  }

  if (error || !content) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <FileIcon className="size-16 text-muted-foreground/20" />
        <p className="text-sm text-muted-foreground">Unable to load text content</p>
      </div>
    )
  }

  const isJson = mimeType === "application/json" || url.endsWith(".json")
  const isXml = mimeType === "application/xml" || mimeType === "text/xml" || url.endsWith(".xml")
  const isMarkdown = mimeType === "text/markdown" || url.endsWith(".md")

  let displayContent = content
  if (isJson) {
    try {
      displayContent = JSON.stringify(JSON.parse(content), null, 2)
    } catch {
      // not valid JSON, show as-is
    }
  }

  return (
    <div className="h-full overflow-auto p-4 sm:p-6 bg-muted/5">
      <pre className="text-sm font-mono whitespace-pre-wrap break-words text-foreground/80 leading-relaxed">
        {displayContent}
      </pre>
      {isMarkdown && (
        <div className="mt-4 p-3 rounded bg-muted/30 text-xs text-muted-foreground">
          Markdown preview rendered as plain text.
        </div>
      )}
      {(isXml) && (
        <div className="mt-4 p-3 rounded bg-muted/30 text-xs text-muted-foreground">
          XML content rendered as plain text.
        </div>
      )}
    </div>
  )
}

function VideoViewer({ url }: { url: string }) {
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

function AudioViewer({ url, name }: { url: string; name: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-6">
      <div className="size-24 rounded-full bg-muted/50 flex items-center justify-center">
        <MusicIcon className="size-12 text-muted-foreground/30" />
      </div>
      <p className="text-sm font-medium text-foreground">{name}</p>
      <audio src={url} controls className="w-full max-w-md" preload="metadata">
        Your browser does not support audio playback.
      </audio>
    </div>
  )
}

function UnsupportedPreview({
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
  const [fitMode, setFitMode] = useState<"width" | "page">("width")

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    },
    [onClose]
  )

  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => setZoom(100), 0)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      clearTimeout(timer)
      document.removeEventListener("keydown", handleKeyDown)
    }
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

  const previewUrl = file.previewUrl || file.url
  const downloadUrl = file.downloadUrl
  const cleanName = normalizeFileName(file.name)

  const iconType = getFileIcon(metadata)
  const style = getFileTypeStyle(iconType)
  const IconComponent = FILE_TYPE_ICONS[iconType as keyof typeof FILE_TYPE_ICONS] ?? FileIcon

  const canZoom = isImage || isPdf
  const showContent = isImage || isPdf || isVideo || isAudio || isText

  function handleOpenExternal() {
    window.open(previewUrl, "_blank")
  }

  function handleDownload() {
    if (!file) return
    triggerDownload(downloadUrl, file.name)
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
          <div className="flex items-center justify-between border-b border-border/50 px-3 py-2 sm:px-4 sm:py-2.5 shrink-0 bg-background/95 backdrop-blur">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className={`size-8 rounded-lg ${style.bg} ${style.darkBg} flex items-center justify-center shrink-0`}>
                <IconComponent className={`size-4 ${style.iconColor} ${style.darkIconColor}`} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{cleanName}</p>
                <div className="flex items-center gap-1.5">
                  <span className={`rounded-[3px] ${style.badge} ${style.darkBadge} px-1 py-px text-[9px] font-semibold uppercase`}>
                    {style.label}
                  </span>
                  <span className="text-[10px] text-muted-foreground/50">
                    {formatFileSize(file.size)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-0.5 shrink-0 ml-2">
              {canZoom && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0"
                    onClick={() => setZoom((z) => Math.max(z - 10, 25))}
                    title="Zoom out (-)"
                  >
                    <ZoomOutIcon className="size-3.5" />
                  </Button>
                  <span className="text-[10px] text-muted-foreground font-mono min-w-[32px] text-center">
                    {zoom}%
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0"
                    onClick={() => setZoom((z) => Math.min(z + 10, 500))}
                    title="Zoom in (+)"
                  >
                    <ZoomInIcon className="size-3.5" />
                  </Button>
                  {isPdf && (
                    <>
                      <div className="w-px h-4 bg-border/50 mx-1" />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0"
                        onClick={() => { setFitMode("width"); setZoom(100) }}
                        title="Fit width"
                      >
                        <StretchHorizontalIcon className="size-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0"
                        onClick={() => { setFitMode("page"); setZoom(100) }}
                        title="Fit page"
                      >
                        <MaximizeIcon className="size-3.5" />
                      </Button>
                    </>
                  )}
                  <div className="w-px h-4 bg-border/50 mx-1" />
                </>
              )}

              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0"
                onClick={handleOpenExternal}
                title="Open in new tab"
              >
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

          <div className="flex-1 min-h-0 overflow-hidden">
            {showContent ? (
              isImage ? (
                <ImageViewer url={previewUrl} name={file.name} />
              ) : isPdf ? (
                <PdfViewer url={previewUrl} onOpenExternal={handleOpenExternal} zoom={zoom} fitMode={fitMode} onZoomChange={setZoom} />
              ) : isVideo ? (
                <VideoViewer url={previewUrl} />
              ) : isAudio ? (
                <AudioViewer url={previewUrl} name={file.name} />
              ) : isText ? (
                <TextViewer url={previewUrl} mimeType={file.mimeType} />
              ) : null
            ) : (
              <UnsupportedPreview
                file={file}
                downloadUrl={downloadUrl}
                onOpenExternal={handleOpenExternal}
              />
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export { FilePreview }
