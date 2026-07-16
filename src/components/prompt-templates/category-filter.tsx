"use client"

import { Button } from "@/components/ui/button"
import { PROMPT_CATEGORIES } from "@/config/prompt-templates"

export function CategoryFilter({
  selected,
  onSelect,
  counts,
}: {
  selected: string | null
  onSelect: (category: string | null) => void
  counts: Record<string, number>
}) {
  const total = Object.values(counts).reduce((a, b) => a + b, 0)

  return (
    <div className="flex flex-wrap gap-1.5">
      <Button
        variant={selected === null ? "default" : "outline"}
        size="sm"
        className="h-7 text-xs"
        onClick={() => onSelect(null)}
      >
        All
        <span className="ml-1.5 text-[10px] opacity-60">{total}</span>
      </Button>
      {PROMPT_CATEGORIES.map((cat) => {
        const count = counts[cat.value] ?? 0
        if (count === 0) return null
        return (
          <Button
            key={cat.value}
            variant={selected === cat.value ? "default" : "outline"}
            size="sm"
            className="h-7 text-xs"
            onClick={() =>
              onSelect(selected === cat.value ? null : cat.value)
            }
          >
            {cat.label}
            <span className="ml-1.5 text-[10px] opacity-60">{count}</span>
          </Button>
        )
      })}
    </div>
  )
}
