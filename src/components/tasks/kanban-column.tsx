"use client"

import { KanbanCard } from "@/components/tasks/kanban-card"
import type { TaskStatus, TaskData } from "@/lib/validations/task"

const columnStyles: Record<TaskStatus, { dot: string; label: string }> = {
  TODO: { dot: "bg-zinc-400", label: "To Do" },
  IN_PROGRESS: { dot: "bg-blue-500", label: "In Progress" },
  REVIEW: { dot: "bg-amber-500", label: "Review" },
  DONE: { dot: "bg-emerald-500", label: "Done" },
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
        <span className="ml-auto text-xs text-muted-foreground/50">{tasks.length}</span>
      </div>

      <div className="flex flex-col gap-2.5 rounded-xl border border-border/40 bg-muted/20 p-3 min-h-[200px]">
        {tasks.length === 0 ? (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-xs text-muted-foreground">No tasks</p>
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
