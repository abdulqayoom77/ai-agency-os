"use client"

import { KNOWLEDGE_BASE_CATEGORIES, KNOWLEDGE_BASE_CATEGORY_COLORS } from "@/lib/validations/knowledge-base"

const colorMap: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-600 border-blue-500/20 data-[active]:bg-blue-500/20",
  green: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 data-[active]:bg-emerald-500/20",
  purple: "bg-violet-500/10 text-violet-600 border-violet-500/20 data-[active]:bg-violet-500/20",
  amber: "bg-amber-500/10 text-amber-600 border-amber-500/20 data-[active]:bg-amber-500/20",
  rose: "bg-rose-500/10 text-rose-600 border-rose-500/20 data-[active]:bg-rose-500/20",
  gray: "bg-gray-500/10 text-gray-600 border-gray-500/20 data-[active]:bg-gray-500/20",
}

function CategoryFilter({
  selected,
  onSelect,
}: {
  selected: string | null
  onSelect: (category: string | null) => void
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      <button
        type="button"
        onClick={() => onSelect(null)}
        data-active={selected === null ? "" : undefined}
        className="shrink-0 rounded-full border border-border/50 bg-muted/50 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-muted data-[active]:bg-muted"
      >
        All
      </button>
      {KNOWLEDGE_BASE_CATEGORIES.map((cat) => {
        const color = KNOWLEDGE_BASE_CATEGORY_COLORS[cat]
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(selected === cat ? null : cat)}
            data-active={selected === cat ? "" : undefined}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${colorMap[color]}`}
          >
            {cat}
          </button>
        )
      })}
    </div>
  )
}

export { CategoryFilter }
