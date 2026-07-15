"use client"

import { useState, useEffect } from "react"
import { FileIcon, Loader2Icon } from "lucide-react"

export function TextViewer({ url, mimeType }: { url: string; mimeType: string }) {
  const [content, setContent] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch(url)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.text() })
      .then((text) => { if (!cancelled) { setContent(text); setLoading(false) } })
      .catch(() => { if (!cancelled) { setError(true); setLoading(false) } })
    return () => { cancelled = true }
  }, [url])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full gap-2">
        <Loader2Icon className="size-4 animate-spin text-muted-foreground/40" />
        <div className="text-sm text-muted-foreground">Loading…</div>
      </div>
    )
  }

  if (error || content === null) {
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
    try { displayContent = JSON.stringify(JSON.parse(content), null, 2) } catch { /* show as-is */ }
  }

  const lines = displayContent.split("\n")

  return (
    <div className="h-full overflow-auto bg-muted/5">
      <div className="flex p-4 sm:p-6 min-w-fit">
        <div className="select-none pr-4 text-right text-xs font-mono text-muted-foreground/30 leading-relaxed shrink-0">
          {lines.map((_, i) => <div key={i}>{i + 1}</div>)}
        </div>
        <pre className="text-sm font-mono whitespace-pre-wrap break-words text-foreground/80 leading-relaxed min-w-0 flex-1">
          {displayContent}
        </pre>
      </div>
      {isMarkdown && (
        <div className="mx-4 sm:mx-6 mb-4 p-3 rounded bg-muted/30 text-xs text-muted-foreground">
          Markdown preview rendered as plain text.
        </div>
      )}
      {isXml && (
        <div className="mx-4 sm:mx-6 mb-4 p-3 rounded bg-muted/30 text-xs text-muted-foreground">
          XML content rendered as plain text.
        </div>
      )}
    </div>
  )
}
