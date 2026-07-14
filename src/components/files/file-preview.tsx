"use client"

import { useEffect, useState } from "react"
import { XIcon, DownloadIcon, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { FileData } from "@/lib/files/actions"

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

  const isImage = file.type === "image"

  return (
    <div className="fixed inset-0 z-50" style={{ pointerEvents: open ? "auto" : "none" }}>
      <div
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <div
        className={`absolute inset-y-0 right-0 w-full max-w-2xl bg-background shadow-xl border-l border-border/50 overflow-y-auto transition-transform duration-300 ease-out will-change-transform ${
          mounted ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border/50 bg-background/95 backdrop-blur px-6 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <h2 className="text-lg font-semibold truncate">{file.name}</h2>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={file.url}
              download={file.name}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="ghost" size="sm">
                <DownloadIcon className="size-4" />
              </Button>
            </a>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <XIcon className="size-4" />
            </Button>
          </div>
        </div>

        <div className="p-6">
          {isImage ? (
            <div className="rounded-lg overflow-hidden border border-border/50">
              <img
                src={file.url}
                alt={file.name}
                className="w-full"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border border-border/50 bg-muted/30 p-12">
              <ImageIcon className="size-12 text-muted-foreground/30 mb-4" />
              <p className="text-sm text-muted-foreground">Document preview not available</p>
              <a
                href={file.url}
                download={file.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm" className="mt-4">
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
