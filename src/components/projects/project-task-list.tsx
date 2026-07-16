"use client"

import Link from "next/link"
import { ListTodoIcon, ArrowRightIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TaskStatusDot } from "@/components/tasks/task-status-dot"
import { TaskPriorityBadge } from "@/components/tasks/task-priority-badge"
import type { TaskData } from "@/lib/validations/task"

function ProjectTaskList({
  tasks,
}: {
  tasks: TaskData[]
  projectId?: string
}) {
  const displayTasks = tasks.slice(0, 10)
  const hasMore = tasks.length > 10

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ListTodoIcon className="size-4 text-muted-foreground/80" />
          Tasks
          <span className="ml-auto text-xs font-normal text-muted-foreground/70">
            {tasks.length}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/30 py-8 text-center">
            <ListTodoIcon className="mb-2 size-8 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground/70">No tasks yet</p>
            <p className="mt-1 text-xs text-muted-foreground/60">
              Create tasks to track work on this project
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {displayTasks.map((task) => (
              <Link
                key={task.id}
                href={`/tasks/${task.id}`}
                className="flex items-center gap-3 rounded-md px-2 py-2 transition-colors hover:bg-muted/50"
              >
                <TaskStatusDot status={task.status} />
                <span className="flex-1 truncate text-sm text-foreground/80">
                  {task.title}
                </span>
                <TaskPriorityBadge priority={task.priority} />
              </Link>
            ))}
            {hasMore && (
              <Link
                href="/tasks"
                className="flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium text-primary transition-colors hover:text-primary/80"
              >
                View all {tasks.length} tasks
                <ArrowRightIcon className="size-3" />
              </Link>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export { ProjectTaskList }
