"use client"

import Link from "next/link"
import { FolderKanbanIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TaskStatusDot } from "@/components/tasks/task-status-dot"
import type { TaskData } from "@/lib/validations/task"

function TaskRelated({
  tasks,
  projectName,
}: {
  tasks: TaskData[]
  projectName: string
}) {
  if (tasks.length === 0) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FolderKanbanIcon className="size-4 text-muted-foreground/80" />
          Other tasks in {projectName}
          <span className="ml-auto text-xs font-normal text-muted-foreground/70">
            {tasks.length}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          {tasks.slice(0, 5).map((task) => (
            <Link
              key={task.id}
              href={`/tasks/${task.id}`}
              className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted/50"
            >
              <TaskStatusDot status={task.status} />
              <span className="truncate text-foreground/80">{task.title}</span>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export { TaskRelated }
