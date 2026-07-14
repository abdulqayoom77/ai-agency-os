"use client"

import { XIcon, PinIcon, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MarkdownPreview } from "@/components/notes/markdown-preview"
import { KNOWLEDGE_BASE_CATEGORY_COLORS } from "@/lib/validations/knowledge-base"
import type { KnowledgeBaseData } from "@/lib/knowledge-base/actions"

const bgColorMap: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-600",
  green: "bg-emerald-500/10 text-emerald-600",
  purple: "bg-violet-500/10 text-violet-600",
  amber: "bg-amber-500/10 text-amber-600",
  rose: "bg-rose-500/10 text-rose-600",
  gray: "bg-gray-500/10 text-gray-600",
}

function KnowledgeBaseSlideOver({
  item,
  open,
  onClose,
}: {
  item: KnowledgeBaseData | null
  open: boolean
  onClose: () => void
}) {
  if (!open || !item) return null

  const color = KNOWLEDGE_BASE_CATEGORY_COLORS[item.category] ?? "gray"
  const bgClass = bgColorMap[color] ?? "bg-gray-500/10 text-gray-600"

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-background shadow-xl border-l border-border/50 overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border/50 bg-background/95 backdrop-blur px-6 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <h2 className="text-lg font-semibold truncate">{item.title}</h2>
            {item.isPinned && (
              <PinIcon className="size-4 shrink-0 text-amber-500 fill-amber-500" />
            )}
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="shrink-0">
            <XIcon className="size-4" />
          </Button>
        </div>

        <div className="px-6 py-6 space-y-6">
          <div className="flex items-center gap-3">
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${bgClass}`}>
              {item.category}
            </span>
            <span className="text-xs text-muted-foreground/50">
              Updated {new Date(item.updatedAt).toLocaleDateString()}
            </span>
          </div>

          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {item.content && (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <MarkdownPreview content={item.content} />
            </div>
          )}

          {item.attachments && item.attachments.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium flex items-center gap-1.5">
                <ImageIcon className="size-4" />
                Images ({item.attachments.length})
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {item.attachments.map((att, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-lg border border-border/50"
                  >
                    <img
                      src={att.url}
                      alt={att.name}
                      className="w-full h-40 object-cover"
                    />
                    <div className="px-2 py-1 bg-muted/30">
                      <p className="text-[10px] text-muted-foreground truncate">{att.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export { KnowledgeBaseSlideOver }
