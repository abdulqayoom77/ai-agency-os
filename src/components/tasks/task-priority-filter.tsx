"use client"

import { TASK_PRIORITY_CONFIG, type TaskPriority } from "@/lib/validations/task"

const priorityFilterConfig: Record<string, { label: string; dotClass: string }> = {
  ALL: { label: "All", dotClass: "bg-foreground" },
  URGENT: { label: "Urgent", dotClass: TASK_PRIORITY_CONFIG.URGENT.dotClass },
  HIGH: { label: "High", dotClass: TASK_PRIORITY_CONFIG.HIGH.dotClass },
  MEDIUM: { label: "Medium", dotClass: TASK_PRIORITY_CONFIG.MEDIUM.dotClass },
  LOW: { label: "Low", dotClass: TASK_PRIORITY_CONFIG.LOW.dotClass },
}

type PriorityFilterValue = "ALL" | TaskPriority

function TaskPriorityFilter({
  value,
  onChange,
}: {
  value: PriorityFilterValue
  onChange: (value: PriorityFilterValue) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter by priority">
      {(Object.keys(priorityFilterConfig) as PriorityFilterValue[]).map((key) => {
        const config = priorityFilterConfig[key]
        const isActive = value === key
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(key)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-150 ${
              isActive
                ? "bg-foreground text-background shadow-sm"
                : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <span className={`size-1.5 rounded-full ${config.dotClass}`} />
            {config.label}
          </button>
        )
      })}
    </div>
  )
}

export { TaskPriorityFilter }
export type { PriorityFilterValue }
