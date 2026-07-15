"use client"

import { PdfThumb, type PdfDoc } from "./pdf-thumb"

export function PdfThumbnailSidebar({
  open,
  pdf,
  pageCount,
  currentPage,
  rotation,
  onPageSelect,
}: {
  open: boolean
  pdf: PdfDoc
  pageCount: number
  currentPage: number
  rotation: number
  onPageSelect: (n: number) => void
}) {
  return (
    <div
      className="hidden sm:flex flex-col shrink-0 border-r border-border/40 bg-muted/20 transition-all duration-200 overflow-hidden"
      style={{ width: open ? 160 : 0 }}
      aria-hidden={!open}
    >
      <div
        data-thumb-scroll
        className="flex-1 overflow-y-auto overflow-x-hidden p-2 space-y-1"
        style={{ width: 160 }}
      >
        {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
          <PdfThumb
            key={n}
            pdf={pdf}
            pageNumber={n}
            rotation={rotation}
            active={n === currentPage}
            onSelect={onPageSelect}
          />
        ))}
      </div>
    </div>
  )
}
