"use client"

import { useRef, useEffect } from "react"
import { SearchIcon, ChevronUpIcon, ChevronDownIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PdfSearchPanel({
  open,
  term,
  matchCount,
  matchIndex,
  onTermChange,
  onPrev,
  onNext,
  onClose,
}: {
  open: boolean
  term: string
  matchCount: number
  matchIndex: number
  onTermChange: (v: string) => void
  onPrev: () => void
  onNext: () => void
  onClose: () => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 0)
  }, [open])

  if (!open) return null

  return (
    <div className="absolute top-0 right-0 z-20 m-3 flex items-center gap-1 rounded-lg border border-border/50 bg-background/95 shadow-xl backdrop-blur-md px-2 py-1.5">
      <SearchIcon className="size-3.5 text-muted-foreground shrink-0" />
      <input
        ref={inputRef}
        value={term}
        onChange={(e) => onTermChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") onNext()
          if (e.key === "Escape") onClose()
        }}
        placeholder="Search…"
        className="h-7 w-36 sm:w-48 rounded-md bg-transparent px-1.5 text-xs outline-none placeholder:text-muted-foreground/50"
        aria-label="Search in PDF"
      />
      <span className="text-[10px] text-muted-foreground tabular-nums min-w-[36px] text-center shrink-0">
        {matchCount > 0 ? `${matchIndex}/${matchCount}` : "0/0"}
      </span>
      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 shrink-0" onClick={onPrev} disabled={matchCount === 0} aria-label="Previous match">
        <ChevronUpIcon className="size-3.5" />
      </Button>
      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 shrink-0" onClick={onNext} disabled={matchCount === 0} aria-label="Next match">
        <ChevronDownIcon className="size-3.5" />
      </Button>
      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 shrink-0" onClick={onClose} aria-label="Close search">
        <XIcon className="size-3.5" />
      </Button>
    </div>
  )
}
