"use client"

import { useDroppable } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { KanbanCard } from "@/components/tasks/kanban-card"
import { TASK_STATUS_CONFIG } from "@/lib/validations/task"
import type { TaskStatus, TaskData } from "@/lib/validations/task"

const dotStyles: Record<TaskStatus, string> = {
  TODO: "bg-muted-foreground/50",
  IN_PROGRESS: "bg-info",
  REVIEW: "bg-warning",
  DONE: "bg-success",
}

function KanbanColumn({
  status,
  tasks,
  isOver,
  onEdit,
  onDelete,
}: {
  status: TaskStatus
  tasks: TaskData[]
  isOver?: boolean
  onEdit?: (task: TaskData) => void
  onDelete?: (task: TaskData) => void
}) {
  const config = TASK_STATUS_CONFIG[status]
  const dotClass = dotStyles[status]
  const taskIds = tasks.map((t) => t.id)

  const { setNodeRef } = useDroppable({ id: status })

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className={`size-2 rounded-full ${dotClass}`} />
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {config.label}
        </h3>
        <span className="ml-auto text-xs text-muted-foreground/70">{tasks.length}</span>
      </div>

      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        <div
          ref={setNodeRef}
          className={`flex flex-col gap-2.5 rounded-xl border p-3 min-h-[calc(100vh-280px)] transition-colors duration-150 shadow-sm shadow-black/15 dark:shadow-black/35 dark:ring-1 dark:ring-white/6 ${
            tasks.length === 0 ? "border-dashed border-border/40" : "border-border/80"
          } ${isOver ? "bg-primary/5 ring-2 ring-primary/20 border-primary/30" : "bg-card"}`}
        >
          {tasks.length === 0 && !isOver ? (
            <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border/30 p-6">
              <p className="text-xs text-muted-foreground/60 italic">Drop tasks here</p>
            </div>
          ) : (
            tasks.map((task) => (
              <KanbanCard
                key={task.id}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      </SortableContext>
    </div>
  )
}

export { KanbanColumn }
