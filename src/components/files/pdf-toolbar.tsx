"use client"

import { useState } from "react"
import {
  ZoomInIcon,
  ZoomOutIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PanelLeftIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export function PdfToolbar({
  currentPage,
  pageCount,
  zoom,
  sidebarOpen,
  canToggleSidebar,
  onPrev,
  onNext,
  onPageInput,
  onZoomIn,
  onZoomOut,
  onToggleSidebar,
}: {
  currentPage: number
  pageCount: number
  zoom: number
  sidebarOpen: boolean
  canToggleSidebar: boolean
  onPrev: () => void
  onNext: () => void
  onPageInput: (v: string) => void
  onZoomIn: () => void
  onZoomOut: () => void
  onToggleSidebar: () => void
}) {
  const [pageInput, setPageInput] = useState(String(currentPage))

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 rounded-xl border border-border/50 bg-background/95 shadow-xl backdrop-blur-md px-2 py-1.5">
      {canToggleSidebar && (
        <Button
          variant={sidebarOpen ? "secondary" : "ghost"}
          size="sm"
          className="h-8 w-8 p-0"
          onClick={onToggleSidebar}
          title="Toggle thumbnails"
          aria-label="Toggle thumbnail sidebar"
        >
          <PanelLeftIcon className="size-4" />
        </Button>
      )}

      {pageCount > 1 && (
        <div className="flex items-center gap-0.5">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={onPrev}
            disabled={currentPage <= 1}
            aria-label="Previous page"
          >
            <ChevronLeftIcon className="size-4" />
          </Button>
          <input
            value={pageInput}
            onChange={(e) => setPageInput(e.target.value.replace(/[^0-9]/g, ""))}
            onBlur={() => {
              onPageInput(pageInput)
              setPageInput(String(currentPage))
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onPageInput(pageInput)
                setPageInput(String(currentPage))
              }
            }}
            className="h-8 w-10 rounded-md border border-border/60 bg-background text-center text-xs font-medium outline-none focus:ring-2 focus:ring-ring/40 tabular-nums"
            aria-label="Page number"
          />
          <span className="text-xs text-muted-foreground tabular-nums px-1">
            / {pageCount}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={onNext}
            disabled={currentPage >= pageCount}
            aria-label="Next page"
          >
            <ChevronRightIcon className="size-4" />
          </Button>
        </div>
      )}

      <div className="w-px h-5 bg-border/50 mx-1" />

      <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={onZoomOut} title="Zoom out" aria-label="Zoom out">
        <ZoomOutIcon className="size-4" />
      </Button>
      <span className="text-xs font-mono font-medium min-w-[40px] text-center tabular-nums text-muted-foreground">
        {Math.round(zoom)}%
      </span>
      <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={onZoomIn} title="Zoom in" aria-label="Zoom in">
        <ZoomInIcon className="size-4" />
      </Button>
    </div>
  )
}
