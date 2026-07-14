"use client"

import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { GripVerticalIcon } from "lucide-react"
import { TaskPriorityBadge } from "@/components/tasks/task-priority-badge"
import type { TaskData } from "@/lib/validations/task"

function KanbanCard({ task }: { task: TaskData }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { task } })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const dueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : null

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group rounded-lg bg-surface-elevated shadow-md shadow-black/25 ring-1 ring-border/50 p-4 transition-all duration-150 hover:shadow-lg hover:ring-border/70 dark:shadow-black/50 dark:ring-white/8 dark:hover:ring-white/12 ${
        isDragging ? "opacity-50 shadow-xl ring-primary/30" : ""
      }`}
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <TaskPriorityBadge priority={task.priority} />
          <button
            type="button"
            className="cursor-grab rounded p-0.5 text-muted-foreground/40 transition-colors hover:text-muted-foreground active:cursor-grabbing"
            aria-label={`Drag ${task.title}`}
            {...attributes}
            {...listeners}
          >
            <GripVerticalIcon className="size-4" />
          </button>
        </div>

        <p className="text-[13px] font-medium leading-snug text-foreground">
          {task.title}
        </p>

        {task.project && (
          <p className="text-xs text-muted-foreground">{task.project.name}</p>
        )}

        {dueDate && (
          <p className="text-xs text-muted-foreground/70">{dueDate}</p>
        )}
      </div>
    </div>
  )
}

function KanbanCardOverlay({ task }: { task: TaskData }) {
  const dueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : null

  return (
    <div className="w-[280px] rounded-lg bg-surface-elevated shadow-2xl ring-2 ring-primary/30 p-4 opacity-90 rotate-2">
      <div className="space-y-2.5">
        <TaskPriorityBadge priority={task.priority} />
        <p className="text-[13px] font-medium leading-snug text-foreground">
          {task.title}
        </p>
        {task.project && (
          <p className="text-xs text-muted-foreground">{task.project.name}</p>
        )}
        {dueDate && (
          <p className="text-xs text-muted-foreground/70">{dueDate}</p>
        )}
      </div>
    </div>
  )
}

export { KanbanCard, KanbanCardOverlay }
