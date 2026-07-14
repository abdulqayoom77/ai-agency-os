"use client"

import { PinIcon, TrashIcon, PencilIcon, ImageIcon } from "lucide-react"
import { KNOWLEDGE_BASE_CATEGORY_COLORS } from "@/lib/validations/knowledge-base"
import type { KnowledgeBaseData } from "@/lib/knowledge-base/actions"

const borderColorMap: Record<string, string> = {
  blue: "border-l-blue-500",
  green: "border-l-emerald-500",
  purple: "border-l-violet-500",
  amber: "border-l-amber-500",
  rose: "border-l-rose-500",
  gray: "border-l-gray-500",
}

function KnowledgeBaseCard({
  item,
  onOpen,
  onEdit,
  onDelete,
  onPin,
}: {
  item: KnowledgeBaseData
  onOpen: () => void
  onEdit: () => void
  onDelete: () => void
  onPin: () => void
}) {
  const color = KNOWLEDGE_BASE_CATEGORY_COLORS[item.category] ?? "gray"
  const borderColor = borderColorMap[color] ?? "border-l-gray-500"

  const snippet = item.content
    ? item.content.replace(/[#*`>\-]/g, "").slice(0, 120)
    : "No content"

  return (
    <div
      className={`group relative rounded-xl border border-border/50 bg-card p-4 border-l-[3px] ${borderColor} hover:ring-1 hover:ring-border/30 transition-all cursor-pointer shadow-sm shadow-black/20 dark:shadow-black/40 dark:ring-1 dark:ring-white/[0.06] dark:hover:ring-white/12`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onOpen()
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open article: ${item.title}`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-sm font-semibold line-clamp-1">{item.title}</h3>
        <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          {item.isPinned && (
            <PinIcon className="size-3.5 text-amber-500 fill-amber-500" />
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onPin()
            }}
            className="rounded p-0.5 text-muted-foreground/50 hover:text-muted-foreground"
            aria-label={item.isPinned ? "Unpin article" : "Pin article"}
          >
            <PinIcon className={`size-3.5 ${item.isPinned ? "fill-amber-500 text-amber-500" : ""}`} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onEdit()
            }}
            className="rounded p-0.5 text-muted-foreground/50 hover:text-muted-foreground"
            aria-label="Edit article"
          >
            <PencilIcon className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            className="rounded p-0.5 text-muted-foreground/50 hover:text-destructive"
            aria-label="Delete article"
          >
            <TrashIcon className="size-3.5" />
          </button>
        </div>
      </div>

      <p className="text-xs text-muted-foreground/70 line-clamp-2 mb-3">{snippet}</p>

      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {item.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
          {item.tags.length > 3 && (
            <span className="text-[10px] text-muted-foreground/50">
              +{item.tags.length - 3}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground/50 shrink-0">
          {item.attachments && item.attachments.length > 0 && (
            <span className="flex items-center gap-0.5">
              <ImageIcon className="size-3" />
              {item.attachments.length}
            </span>
          )}
          <span className="rounded bg-muted/50 px-1.5 py-0.5">{item.category}</span>
        </div>
      </div>
    </div>
  )
}

export { KnowledgeBaseCard }
