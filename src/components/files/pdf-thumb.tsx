"use client"

import { useEffect, useRef, useState } from "react"
import { Loader2Icon } from "lucide-react"

export type PdfDoc = { numPages: number; getPage: (n: number) => Promise<unknown> }

export function PdfThumb({
  pdf,
  pageNumber,
  rotation,
  active,
  onSelect,
}: {
  pdf: PdfDoc
  pageNumber: number
  rotation: number
  active: boolean
  onSelect: (n: number) => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLButtonElement>(null)
  const [rendered, setRendered] = useState(false)

  async function renderThumb() {
    try {
      const page = await pdf.getPage(pageNumber)
      const base = (page as { getViewport: (opts: { scale: number; rotation: number }) => { width: number; height: number } }).getViewport({ scale: 1, rotation })
      const s = 120 / base.width
      const vp = (page as { getViewport: (opts: { scale: number; rotation: number }) => unknown }).getViewport({ scale: s, rotation })
      const c = canvasRef.current
      if (!c) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const vpc = vp as { width: number; height: number }
      c.width = Math.floor(vpc.width * dpr)
      c.height = Math.floor(vpc.height * dpr)
      c.style.width = `${vpc.width}px`
      c.style.height = `${vpc.height}px`
      const ctx = c.getContext("2d")
      if (!ctx) return
      await (page as { render: (opts: { canvasContext: CanvasRenderingContext2D; viewport: unknown; transform?: number[] }) => { promise: Promise<void> } }).render({ canvasContext: ctx, viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined }).promise
      setRendered(true)
    } catch { /* silent */ }
  }

  useEffect(() => {
    const el = wrapRef.current
    if (!el || rendered) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          renderThumb()
          obs.disconnect()
        }
      },
      { root: el.closest("[data-thumb-scroll]"), rootMargin: "200px" }
    )
    obs.observe(el)
    return () => obs.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <button
      ref={wrapRef}
      onClick={() => onSelect(pageNumber)}
      className={`flex flex-col items-center gap-1.5 rounded-lg p-1.5 w-full transition-all duration-150 ${
        active
          ? "bg-accent ring-1 ring-primary/30"
          : "hover:bg-muted/60"
      }`}
      title={`Page ${pageNumber}`}
      aria-label={`Go to page ${pageNumber}`}
    >
      <div
        className={`flex items-center justify-center bg-background rounded-md shadow-sm border transition-colors duration-150 overflow-hidden ${
          active ? "border-primary/50 shadow-md" : "border-border/40"
        }`}
        style={{ width: 120, minHeight: 84 }}
      >
        <canvas ref={canvasRef} className={rendered ? "block" : "hidden"} />
        {!rendered && <Loader2Icon className="size-4 animate-spin text-muted-foreground/30" />}
      </div>
      <span className={`text-[10px] tabular-nums font-medium ${active ? "text-primary" : "text-muted-foreground"}`}>
        {pageNumber}
      </span>
    </button>
  )
}
