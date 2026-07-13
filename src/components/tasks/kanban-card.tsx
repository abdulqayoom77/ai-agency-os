"use client"

import Link from "next/link"
import { GripVerticalIcon } from "lucide-react"
import { TaskPriorityBadge } from "@/components/tasks/task-priority-badge"
import type { TaskData } from "@/lib/validations/task"

function KanbanCard({ task }: { task: TaskData }) {
  const dueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : null

  return (
    <Link
      href={`/tasks/${task.id}`}
      className="group block rounded-lg bg-surface-elevated shadow-md ring-1 ring-border/50 p-4 transition-all duration-150 hover:shadow-lg hover:ring-border/70"
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <TaskPriorityBadge priority={task.priority} />
          <GripVerticalIcon className="size-4 text-muted-foreground/40 opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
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
    </Link>
  )
}

export { KanbanCard }
