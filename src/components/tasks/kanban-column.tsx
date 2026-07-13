"use client"

import { KanbanCard } from "@/components/tasks/kanban-card"
import type { TaskStatus, TaskData } from "@/lib/validations/task"

const columnStyles: Record<TaskStatus, { dot: string; label: string }> = {
  TODO: { dot: "bg-muted-foreground/50", label: "To Do" },
  IN_PROGRESS: { dot: "bg-info", label: "In Progress" },
  REVIEW: { dot: "bg-warning", label: "Review" },
  DONE: { dot: "bg-success", label: "Done" },
}

function KanbanColumn({
  status,
  tasks,
}: {
  status: TaskStatus
  tasks: TaskData[]
}) {
  const config = columnStyles[status]

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className={`size-2 rounded-full ${config.dot}`} />
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {config.label}
        </h3>
        <span className="ml-auto text-xs text-muted-foreground/70">{tasks.length}</span>
      </div>

      <div className={`flex flex-col gap-2.5 rounded-xl bg-card border p-3 min-h-[calc(100vh-280px)] ${tasks.length === 0 ? "border-dashed border-border/40" : "border-border/80"}`}>
        {tasks.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border/30 p-6">
            <p className="text-xs text-muted-foreground/60 italic">Drop tasks here</p>
          </div>
        ) : (
          tasks.map((task) => (
            <KanbanCard key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  )
}

export { KanbanColumn }
