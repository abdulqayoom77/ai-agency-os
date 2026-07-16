"use client"

import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import Link from "next/link"
import { GripVerticalIcon, PencilIcon, TrashIcon, AlertTriangleIcon } from "lucide-react"
import { TaskPriorityBadge } from "@/components/tasks/task-priority-badge"
import { isOverdue } from "@/lib/tasks/task-utils"
import type { TaskData } from "@/lib/validations/task"

function KanbanCard({
  task,
  onEdit,
  onDelete,
}: {
  task: TaskData
  onEdit?: (task: TaskData) => void
  onDelete?: (task: TaskData) => void
}) {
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

  const overdue = isOverdue(task)

  const dueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : null

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group rounded-lg bg-surface-elevated shadow-md shadow-black/25 ring-1 p-4 transition-all duration-150 hover:shadow-lg dark:shadow-black/50 dark:hover:ring-white/12 ${
        isDragging
          ? "opacity-50 shadow-xl ring-primary/30"
          : overdue
            ? "ring-red-500/50 hover:ring-red-500/70"
            : "ring-border/50 hover:ring-border/70 dark:ring-white/8"
      }`}
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <TaskPriorityBadge priority={task.priority} />
          <div className="flex items-center gap-1">
            {overdue && (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-500/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-red-600 dark:text-red-400">
                <AlertTriangleIcon className="size-2.5" />
                Overdue
              </span>
            )}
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
        </div>

        <Link
          href={`/tasks/${task.id}`}
          className="block space-y-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          onClick={(e) => e.stopPropagation()}
        >
          <p className="text-[13px] font-medium leading-snug text-foreground">
            {task.title}
          </p>

          {task.project && (
            <p className="text-xs text-muted-foreground">{task.project.name}</p>
          )}

          {dueDate && (
            <p className={`text-xs ${overdue ? "font-medium text-red-600 dark:text-red-400" : "text-muted-foreground/70"}`}>
              {dueDate}
            </p>
          )}
        </Link>

        <div className="flex items-center gap-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
          <button
            type="button"
            className="rounded-md p-1 text-muted-foreground/40 transition-colors hover:bg-muted/50 hover:text-foreground"
            aria-label={`Edit ${task.title}`}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onEdit?.(task)
            }}
          >
            <PencilIcon className="size-3.5" />
          </button>
          <button
            type="button"
            className="rounded-md p-1 text-muted-foreground/40 transition-colors hover:bg-destructive/10 hover:text-destructive"
            aria-label={`Delete ${task.title}`}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onDelete?.(task)
            }}
          >
            <TrashIcon className="size-3.5" />
          </button>
        </div>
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
