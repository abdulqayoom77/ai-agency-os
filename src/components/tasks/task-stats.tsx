"use client"

import { TASK_STATUS_CONFIG, type TaskStatus, type TaskData } from "@/lib/validations/task"

const statusBorderColors: Record<TaskStatus, string> = {
  TODO: "border-l-zinc-400",
  IN_PROGRESS: "border-l-blue-500",
  REVIEW: "border-l-amber-500",
  DONE: "border-l-emerald-500",
}

const statusTextColors: Record<TaskStatus, string> = {
  TODO: "text-zinc-600 dark:text-zinc-400",
  IN_PROGRESS: "text-blue-600 dark:text-blue-400",
  REVIEW: "text-amber-600 dark:text-amber-400",
  DONE: "text-emerald-600 dark:text-emerald-400",
}

type TaskStatsProps =
  | { tasks: TaskData[] }
  | { counts: Record<TaskStatus, number>; total: number }

function computeFromTasks(tasks: TaskData[]) {
  const counts: Record<TaskStatus, number> = { TODO: 0, IN_PROGRESS: 0, REVIEW: 0, DONE: 0 }
  for (const task of tasks) counts[task.status]++
  return { counts, total: tasks.length }
}

function TaskStats(props: TaskStatsProps) {
  const { counts, total } = "tasks" in props ? computeFromTasks(props.tasks) : props
  const pct = total > 0 ? Math.round((counts.DONE / total) * 100) : 0

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(Object.keys(counts) as TaskStatus[]).map((status) => (
          <div
            key={status}
            className={`flex items-center gap-3 rounded-lg border border-border/60 bg-card p-3 shadow-sm shadow-black/5 dark:shadow-black/20 border-l-4 ${statusBorderColors[status]}`}
          >
            <div className="space-y-0.5">
              <p className={`text-2xl font-bold tabular-nums ${statusTextColors[status]}`}>
                {counts[status]}
              </p>
              <p className="text-xs text-muted-foreground/70">
                {TASK_STATUS_CONFIG[status].label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {total > 0 && (
        <div className="flex items-center gap-3 rounded-lg border border-border/60 bg-card px-4 py-3 shadow-sm shadow-black/5 dark:shadow-black/20">
          <div className="space-y-1.5">
            <p className="text-xs text-muted-foreground/70">Complete</p>
            <p className="text-lg font-bold tabular-nums text-foreground">{pct}%</p>
          </div>
          <div className="h-2 w-24 overflow-hidden rounded-full bg-muted/50">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export { TaskStats }
