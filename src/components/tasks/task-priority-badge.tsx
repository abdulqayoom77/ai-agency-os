import { TASK_PRIORITY_CONFIG } from "@/lib/validations/task"
import type { TaskPriority } from "@/lib/validations/task"

function TaskPriorityBadge({ priority }: { priority: TaskPriority }) {
  const config = TASK_PRIORITY_CONFIG[priority]

  return (
    <span className={`text-[10px] font-semibold uppercase tracking-wide ${config.textClass}`}>
      {config.label}
    </span>
  )
}

export { TaskPriorityBadge }
