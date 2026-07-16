"use client"

import { ListTodoIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { TaskStatus } from "@/lib/validations/task"

type TaskRef = { id: string; status: string }

function ClientTaskSummary({ tasks }: { tasks: TaskRef[] }) {
  const taskCounts = tasks.reduce(
    (acc, t) => {
      acc[t.status as TaskStatus] = (acc[t.status as TaskStatus] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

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
              Tasks will appear here from client projects
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {(["TODO", "IN_PROGRESS", "REVIEW", "DONE"] as TaskStatus[]).map((status) => {
                const count = taskCounts[status] || 0
                if (count === 0) return null
                return (
                  <span
                    key={status}
                    className="inline-flex items-center gap-1 rounded-full bg-muted/50 px-2.5 py-1 text-xs font-medium text-foreground/70"
                  >
                    <span className={`size-1.5 rounded-full ${
                      status === "DONE" ? "bg-emerald-500" :
                      status === "IN_PROGRESS" ? "bg-blue-500" :
                      status === "REVIEW" ? "bg-amber-500" :
                      "bg-slate-400"
                    }`} />
                    {status.replace(/_/g, " ").toLowerCase()} ({count})
                  </span>
                )
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export { ClientTaskSummary }
