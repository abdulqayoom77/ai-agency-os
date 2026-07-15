"use client"

import { useEffect, useRef, useState, useCallback, useImperativeHandle, forwardRef } from "react"
import { FileTextIcon, ExternalLinkIcon, Loader2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PdfThumbnailSidebar } from "./pdf-thumbnail-sidebar"
import { PdfCanvas } from "./pdf-canvas"
import { PdfToolbar } from "./pdf-toolbar"
import { PdfSearchPanel } from "./pdf-search-panel"
import type { PdfDoc } from "./pdf-thumb"

export type PdfViewerHandle = {
  fitWidth: () => void
  fitPage: () => void
}

export const PdfViewer = forwardRef<PdfViewerHandle, {
  url: string
  onOpenExternal: () => void
  zoom: number
  onZoomChange?: (zoom: number) => void
}>(function PdfViewer({
  url,
  onOpenExternal,
  zoom,
  onZoomChange,
}, ref) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const textLayerRef = useRef<HTMLDivElement>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pdfjsRef = useRef<any>(null)
  const pdfRef = useRef<PdfDoc | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderTaskRef = useRef<any>(null)
  const pageDimsRef = useRef<{ w: number; h: number } | null>(null)
  const renderGenerationRef = useRef(0)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [pageCount, setPageCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [matchCount, setMatchCount] = useState(0)
  const [matchIndex, setMatchIndex] = useState(0)
  const [rendering, setRendering] = useState(false)

  const zoomRef = useRef(zoom)
  const rotationRef = useRef(rotation)
  const currentPageRef = useRef(currentPage)

  const getScale = useCallback((zl: number) => {
    if (!pdfRef.current) return 1
    return Math.max(zl / 100, 0.05)
  }, [])

  const renderPage = useCallback(async (pg: number, scale: number, rot: number) => {
    const pdf = pdfRef.current
    const canvas = canvasRef.current
    if (!pdf || !canvas) return
    setRendering(true)

    const gen = ++renderGenerationRef.current
    const page = await (pdf as { getPage: (n: number) => Promise<unknown> }).getPage(pg)
    if (gen !== renderGenerationRef.current) return

    const dpr = window.devicePixelRatio || 1
    const vp = (page as { getViewport: (opts: { scale: number; rotation: number }) => { width: number; height: number } }).getViewport({ scale: scale * dpr, rotation: rot })

    canvas.width = Math.floor(vp.width)
    canvas.height = Math.floor(vp.height)
    canvas.style.width = `${vp.width / dpr}px`
    canvas.style.height = `${vp.height / dpr}px`

    const ctx = canvas.getContext("2d")
    if (!ctx) { setRendering(false); return }

    if (renderTaskRef.current) {
      renderTaskRef.current.cancel()
      renderTaskRef.current = null
    }

    const task = (page as { render: (opts: { canvasContext: CanvasRenderingContext2D; viewport: unknown }) => { promise: Promise<void> } }).render({
      canvasContext: ctx,
      viewport: vp,
    })
    renderTaskRef.current = task
    try { await task.promise } catch { /* cancelled */ }

    const vpCss = (page as { getViewport: (opts: { scale: number; rotation: number }) => { width: number; height: number } }).getViewport({ scale, rotation: rot })
    const tel = textLayerRef.current
    const lib = pdfjsRef.current
    if (tel && lib?.renderTextLayer) {
      tel.innerHTML = ""
      tel.style.width = `${vpCss.width}px`
      tel.style.height = `${vpCss.height}px`
      try {
        const tc = await (page as { getTextContent: () => Promise<unknown> }).getTextContent()
        const t = lib.renderTextLayer({ textContentSource: tc, container: tel, viewport: vpCss })
        await t.promise
        tel.querySelectorAll("span").forEach((s) => {
          if (s instanceof HTMLElement) s.dataset.orig = s.textContent ?? ""
        })
      } catch { /* text layer unavailable */ }
    }

    setRendering(false)
  }, [])

  const rerender = useCallback(async (zl: number, pg: number, rot: number) => {
    if (!pdfRef.current) return
    const s = getScale(zl)
    await renderPage(pg, s, rot)
  }, [getScale, renderPage])

  const computeFitWidth = useCallback(() => {
    const dims = pageDimsRef.current
    const el = containerRef.current
    if (!dims || !el) return 100
    const cw = el.clientWidth
    if (cw <= 0 || dims.w <= 0) return 100
    return Math.round((cw / dims.w) * 100)
  }, [])

  const computeFitPage = useCallback(() => {
    const dims = pageDimsRef.current
    const el = containerRef.current
    if (!dims || !el) return 100
    const cw = el.clientWidth
    const ch = el.clientHeight
    if (cw <= 0 || ch <= 0 || dims.w <= 0 || dims.h <= 0) return 100
    return Math.round(Math.min(cw / dims.w, ch / dims.h) * 100)
  }, [])

  useImperativeHandle(ref, () => ({
    fitWidth() { onZoomChange?.(computeFitWidth()) },
    fitPage()  { onZoomChange?.(computeFitPage()) },
  }), [computeFitWidth, computeFitPage, onZoomChange])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(false)
    const t = setTimeout(async () => {
      try {
        const lib = await import("pdfjs-dist")
        lib.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${lib.version}/build/pdf.worker.min.mjs`
        pdfjsRef.current = lib
        const task = lib.getDocument(url)
        const pdf = await task.promise
        if (cancelled) return
        pdfRef.current = pdf
        setPageCount(pdf.numPages)
        setCurrentPage(1)
        setRotation(0)
        rotationRef.current = 0
        currentPageRef.current = 1

        const page0 = await pdf.getPage(1)
        const vp0 = page0.getViewport({ scale: 1, rotation: 0 })
        pageDimsRef.current = { w: vp0.width, h: vp0.height }

        setLoading(false)
        await renderPage(1, 1, 0)
      } catch { if (!cancelled) { setError(true); setLoading(false) } }
    }, 0)
    return () => {
      cancelled = true
      clearTimeout(t)
      if (renderTaskRef.current) renderTaskRef.current.cancel()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url])

  useEffect(() => { zoomRef.current = zoom; rerender(zoom, currentPage, rotationRef.current) }, [zoom, rerender, currentPage])
  useEffect(() => { rotationRef.current = rotation; rerender(zoomRef.current, currentPage, rotation) }, [rotation, rerender, currentPage])

  const zoomIn = useCallback(() => onZoomChange?.(Math.min(500, zoomRef.current + 10)), [onZoomChange])
  const zoomOut = useCallback(() => onZoomChange?.(Math.max(25, zoomRef.current - 10)), [onZoomChange])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    function onWheel(e: WheelEvent) {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      const d = e.deltaY > 0 ? -5 : 5
      const nz = Math.max(25, Math.min(500, zoomRef.current + d))
      onZoomChange?.(nz)
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
  }, [onZoomChange])

  const goToPage = useCallback(async (pg: number) => {
    if (pg < 1 || pg > pageCount || pg === currentPage) return
    setCurrentPage(pg)
    currentPageRef.current = pg
    clearHighlights()
    const s = getScale(zoomRef.current)
    await renderPage(pg, s, rotationRef.current)
    if (searchTerm) applyHighlight(searchTerm)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageCount, currentPage, searchTerm, getScale, renderPage])

  const handleToolbarPageInput = useCallback((v: string) => {
    const n = parseInt(v, 10)
    if (!Number.isNaN(n)) goToPage(Math.min(Math.max(n, 1), pageCount))
  }, [pageCount, goToPage])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement) return
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); goToPage(currentPage - 1) }
      else if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); goToPage(currentPage + 1) }
      else if ((e.key === "+" || e.key === "=") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); zoomIn() }
      else if (e.key === "-" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); zoomOut() }
      else if ((e.key === "f" || e.key === "F") && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, pageCount, zoomIn, zoomOut])

  function clearHighlights() {
    const el = textLayerRef.current
    if (!el) return
    el.querySelectorAll("span[data-orig]").forEach((s) => {
      if (s instanceof HTMLElement) s.textContent = s.dataset.orig ?? s.textContent
    })
    setMatchCount(0)
    setMatchIndex(0)
  }

  function applyHighlight(term: string) {
    const el = textLayerRef.current
    if (!el || !term.trim()) { clearHighlights(); return }
    const spans = Array.from(el.querySelectorAll("span[data-orig]")) as HTMLElement[]
    let count = 0
    const lower = term.toLowerCase()
    spans.forEach((span) => {
      const orig = span.dataset.orig ?? ""
      const lo = orig.toLowerCase()
      if (!lo.includes(lower)) { span.textContent = orig; return }
      span.innerHTML = ""
      let rest = orig
      let restLo = lo
      while (true) {
        const idx = restLo.indexOf(lower)
        if (idx === -1) { span.append(document.createTextNode(rest)); break }
        if (idx > 0) span.append(document.createTextNode(rest.slice(0, idx)))
        const mark = document.createElement("mark")
        mark.className = "pdf-search-mark"
        mark.dataset.matchIndex = String(count)
        mark.textContent = rest.slice(idx, idx + term.length)
        span.append(mark)
        count++
        rest = rest.slice(idx + term.length)
        restLo = restLo.slice(idx + term.length)
      }
    })
    setMatchCount(count)
    setMatchIndex(count > 0 ? 1 : 0)
    focusMatch(1)
  }

  function focusMatch(idx: number) {
    const el = textLayerRef.current
    if (!el) return
    el.querySelectorAll("mark.pdf-search-mark").forEach((m) => m.classList.remove("pdf-search-mark-active"))
    const t = el.querySelector(`mark[data-match-index="${idx - 1}"]`)
    if (t) {
      t.classList.add("pdf-search-mark-active")
      t.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" })
    }
  }

  function searchNext() {
    if (matchCount === 0) return
    const next = ((matchIndex - 1 + 1 + matchCount) % matchCount) + 1
    setMatchIndex(next)
    focusMatch(next)
  }

  function searchPrev() {
    if (matchCount === 0) return
    const next = ((matchIndex - 1 - 1 + matchCount) % matchCount) + 1
    setMatchIndex(next)
    focusMatch(next)
  }

  useEffect(() => {
    if (searchOpen) {
      /* keep highlights if term exists */
    } else {
      clearHighlights()
    }
  }, [searchOpen])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3">
        <Loader2Icon className="size-6 animate-spin text-muted-foreground/40" />
        <div className="text-xs text-muted-foreground">Loading PDF…</div>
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
    <div className="flex h-full min-h-0">
      <PdfThumbnailSidebar
        open={sidebarOpen}
        pdf={pdfRef.current as PdfDoc}
        pageCount={pageCount}
        currentPage={currentPage}
        rotation={rotation}
        onPageSelect={goToPage}
      />

      <div className="relative flex flex-col flex-1 min-w-0 min-h-0">
        <PdfCanvas
          containerRef={containerRef}
          canvasRef={canvasRef}
          textLayerRef={textLayerRef}
          rendering={rendering}
        />

        <PdfToolbar
          key={currentPage}
          currentPage={currentPage}
          pageCount={pageCount}
          zoom={zoom}
          sidebarOpen={sidebarOpen}
          canToggleSidebar={pageCount > 1}
          onPrev={() => goToPage(currentPage - 1)}
          onNext={() => goToPage(currentPage + 1)}
          onPageInput={handleToolbarPageInput}
          onZoomIn={zoomIn}
          onZoomOut={zoomOut}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
        />

        <PdfSearchPanel
          open={searchOpen}
          term={searchTerm}
          matchCount={matchCount}
          matchIndex={matchIndex}
          onTermChange={(v) => { setSearchTerm(v); applyHighlight(v) }}
          onPrev={searchPrev}
          onNext={searchNext}
          onClose={() => { setSearchOpen(false); setSearchTerm("") }}
        />

        <style>{`
          .pdf-text-layer {
            position: absolute;
            inset: 0;
            overflow: hidden;
            line-height: 1;
            opacity: 1;
          }
          .pdf-text-layer span, .pdf-text-layer br {
            color: transparent;
            position: absolute;
            white-space: pre;
            cursor: text;
            transform-origin: 0% 0%;
          }
          .pdf-text-layer ::selection {
            background: rgba(59, 130, 246, 0.35);
          }
          .pdf-search-mark {
            background: rgba(250, 204, 21, 0.55);
            color: transparent;
            border-radius: 1px;
          }
          .pdf-search-mark-active {
            background: rgba(249, 115, 22, 0.75);
          }
        `}</style>
      </div>
    </div>
  )
})
