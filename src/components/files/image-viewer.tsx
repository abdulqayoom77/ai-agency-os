"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import {
  ZoomInIcon,
  ZoomOutIcon,
  MaximizeIcon,
  StretchHorizontalIcon,
  RotateCcwIcon,
  SearchIcon,
  Loader2Icon,
} from "lucide-react"
import { Button } from "@/components/ui/button"

function Magnifier({
  imgEl,
  mousePos,
  size = 176,
  magnification = 2.5,
}: {
  imgEl: HTMLImageElement
  mousePos: { x: number; y: number }
  size?: number
  magnification?: number
}) {
  const rect = imgEl.getBoundingClientRect()
  const relX = (mousePos.x - rect.left) / rect.width
  const relY = (mousePos.y - rect.top) / rect.height

  if (relX < 0 || relX > 1 || relY < 0 || relY > 1 || rect.width === 0) return null

  const bgWidth = rect.width * magnification
  const bgHeight = rect.height * magnification
  const bgX = -(relX * bgWidth - size / 2)
  const bgY = -(relY * bgHeight - size / 2)

  return (
    <div
      className="pointer-events-none fixed z-[9999] rounded-full border-2 border-border shadow-2xl overflow-hidden bg-background"
      style={{
        width: size,
        height: size,
        left: mousePos.x - size / 2,
        top: mousePos.y - size / 2,
        backgroundImage: `url(${imgEl.currentSrc || imgEl.src})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: `${bgWidth}px ${bgHeight}px`,
        backgroundPosition: `${bgX}px ${bgY}px`,
        boxShadow: "0 12px 32px -8px rgb(0 0 0 / 0.35), inset 0 0 0 1px rgb(0 0 0 / 0.06)",
      }}
    >
      <div className="absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-foreground/30" />
      <div className="absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-foreground/30" />
    </div>
  )
}

export function ImageViewer({ url, name }: { url: string; name: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [zoom, setZoom] = useState(100)
  const [imgSize, setImgSize] = useState({ naturalWidth: 0, naturalHeight: 0 })
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 })
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const dragStart = useRef({ x: 0, y: 0, offsetX: 0, offsetY: 0 })
  const dragMoved = useRef(false)
  const lastTouchDist = useRef(0)
  const [magnifierEnabled, setMagnifierEnabled] = useState(true)
  const [magnifierPos, setMagnifierPos] = useState<{ x: number; y: number } | null>(null)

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

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement) return
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(500, z + 10))
      else if (e.key === "-" || e.key === "_") setZoom((z) => Math.max(10, z - 10))
      else if (e.key === "0") handleReset()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitScreenZoom])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return
    setIsDragging(true)
    dragMoved.current = false
    dragStart.current = { x: e.clientX, y: e.clientY, offsetX: offset.x, offsetY: offset.y }
    e.preventDefault()
  }, [offset])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return
    const dx = e.clientX - dragStart.current.x
    const dy = e.clientY - dragStart.current.y
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved.current = true
    setOffset({ x: dragStart.current.offsetX + dx, y: dragStart.current.offsetY + dy })
  }, [isDragging])

  const handleMouseUp = useCallback(() => setIsDragging(false), [])

  const handleMagnifierMove = useCallback((e: React.MouseEvent) => {
    setMagnifierPos({ x: e.clientX, y: e.clientY })
  }, [])
  const handleMagnifierLeave = useCallback(() => setMagnifierPos(null), [])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX
      const dy = e.touches[0].clientY - e.touches[1].clientY
      lastTouchDist.current = Math.sqrt(dx * dx + dy * dy)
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

  function handleDoubleClick() {
    if (Math.round(zoom) <= Math.round(fitScreenZoom) + 1) {
      setZoom(200)
    } else {
      handleReset()
    }
  }

  const scrollable = scaledWidth > containerSize.width || scaledHeight > containerSize.height

  return (
    <div className="relative w-full h-full overflow-hidden bg-muted/5 select-none">
      {!imgLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2Icon className="size-6 animate-spin text-muted-foreground/40" />
        </div>
      )}
      <div
        ref={containerRef}
        className="w-full h-full overflow-auto"
        onMouseDown={handleMouseDown}
        onMouseMove={(e) => {
          handleMouseMove(e)
          handleMagnifierMove(e)
        }}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          handleMouseUp()
          handleMagnifierLeave()
        }}
        onDoubleClick={handleDoubleClick}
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
              setImgLoaded(true)
              if (zoom === 100 && imgSize.naturalWidth === 0) {
                const containerW = containerRef.current?.clientWidth ?? 0
                if (containerW > 0 && img.naturalWidth > containerW) {
                  setZoom(Math.round((containerW / img.naturalWidth) * 100))
                }
              }
            }}
            style={{
              width: scaledWidth || undefined,
              height: scaledHeight || undefined,
              objectFit: "contain",
              borderRadius: "4px",
              pointerEvents: "none",
              opacity: imgLoaded ? 1 : 0,
              transition: isDragging ? "none" : "width 160ms ease, height 160ms ease, opacity 200ms ease",
              imageRendering: zoom > 150 ? "pixelated" : "auto",
            }}
          />
        </div>
      </div>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-wrap justify-center items-center gap-1 bg-background/90 backdrop-blur border border-border/50 rounded-lg px-2 py-1 shadow-lg max-w-[calc(100%-1.5rem)]">
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => setZoom((z) => Math.max(10, z - 10))} title="Zoom out (-)">
          <ZoomOutIcon className="size-3" />
        </Button>
        <span className="text-[10px] font-mono min-w-[36px] text-center text-muted-foreground tabular-nums">{Math.round(zoom)}%</span>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => setZoom((z) => Math.min(500, z + 10))} title="Zoom in (+)">
          <ZoomInIcon className="size-3" />
        </Button>
        <div className="w-px h-3 bg-border/50 mx-0.5" />
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hidden sm:inline-flex" onClick={handleFitWidth} title="Fit width">
          <StretchHorizontalIcon className="size-3" />
        </Button>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hidden sm:inline-flex" onClick={handleFitHeight} title="Fit height">
          <MaximizeIcon className="size-3 rotate-90" />
        </Button>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={handleFitScreen} title="Fit screen">
          <MaximizeIcon className="size-3" />
        </Button>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={handleActualSize} title="Actual size (100%)">
          <span className="text-[8px] font-bold">1:1</span>
        </Button>
        <div className="w-px h-3 bg-border/50 mx-0.5" />
        <Button
          variant={magnifierEnabled ? "secondary" : "ghost"}
          size="sm"
          className="h-6 w-6 p-0"
          onClick={() => setMagnifierEnabled((v) => !v)}
          title={magnifierEnabled ? "Disable loupe" : "Enable loupe"}
        >
          <SearchIcon className="size-3" />
        </Button>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={handleReset} title="Reset">
          <RotateCcwIcon className="size-3" />
        </Button>
      </div>

      {magnifierEnabled && magnifierPos && !isDragging && imgRef.current && (
        <Magnifier imgEl={imgRef.current} mousePos={magnifierPos} />
      )}
    </div>
  )
}
