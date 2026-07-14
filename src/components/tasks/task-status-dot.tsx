import type { TaskStatus } from "@/lib/validations/task"
import { TASK_STATUS_CONFIG } from "@/lib/validations/task"

const dotStyles: Record<TaskStatus, string> = {
  TODO: "bg-zinc-400",
  IN_PROGRESS: "bg-blue-500",
  REVIEW: "bg-amber-500",
  DONE: "bg-emerald-500",
}

function TaskStatusDot({ status }: { status: TaskStatus }) {
  return (
    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <span className={`size-1.5 rounded-full ${dotStyles[status]}`} />
      {TASK_STATUS_CONFIG[status].label}
    </span>
  )
}

export { TaskStatusDot }
