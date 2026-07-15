"use client"

import { Loader2Icon } from "lucide-react"

export function PdfCanvas({
  containerRef,
  canvasRef,
  textLayerRef,
  rendering,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>
  canvasRef: React.RefObject<HTMLCanvasElement | null>
  textLayerRef: React.RefObject<HTMLDivElement | null>
  rendering: boolean
}) {
  return (
    <div ref={containerRef} className="flex-1 min-h-0 overflow-auto bg-[--pdf-bg,#f5f5f5] dark:bg-[--pdf-bg,#1a1a1a]">
      <div className="flex items-start justify-center min-h-full p-4 sm:p-6">
        <div className="relative shrink-0 rounded shadow-xl" style={{ lineHeight: 0 }}>
          <canvas ref={canvasRef} className="block rounded" />
          <div ref={textLayerRef} className="pdf-text-layer" />
          {rendering && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/30 rounded">
              <Loader2Icon className="size-5 animate-spin text-muted-foreground/50" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
