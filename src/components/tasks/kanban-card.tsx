"use client"

import Link from "next/link"
import { TaskPriorityBadge } from "@/components/tasks/task-priority-badge"
import type { TaskData } from "@/lib/validations/task"

function KanbanCard({ task }: { task: TaskData }) {
  const dueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : null

  return (
    <Link
      href={`/tasks/${task.id}`}
      className="block rounded-lg border border-border/40 bg-card p-4 shadow-sm transition-all duration-150 hover:shadow-md"
    >
      <div className="space-y-2.5">
        <TaskPriorityBadge priority={task.priority} />

        <p className="text-[13px] font-medium leading-snug text-foreground">
          {task.title}
        </p>

        {task.project && (
          <p className="text-xs text-muted-foreground">{task.project.name}</p>
        )}

        {dueDate && (
          <p className="text-xs text-muted-foreground/60">{dueDate}</p>
        )}
      </div>
    </Link>
  )
}

export { KanbanCard }
