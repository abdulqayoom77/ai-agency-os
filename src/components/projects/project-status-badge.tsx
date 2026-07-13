import { PROJECT_STATUS_CONFIG } from "@/lib/validations/project"
import type { ProjectStatus } from "@/lib/validations/project"

const statusStyles: Record<ProjectStatus, string> = {
  ACTIVE: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
  COMPLETED: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
  ON_HOLD: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
  CANCELLED: "bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/20",
}

function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const config = PROJECT_STATUS_CONFIG[status]

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusStyles[status]}`}
    >
      <span className={`mr-1.5 size-1.5 rounded-full ${
        status === "ACTIVE" ? "bg-emerald-500" :
        status === "COMPLETED" ? "bg-blue-500" :
        status === "ON_HOLD" ? "bg-amber-500" :
        "bg-rose-500"
      }`} />
      {config.label}
    </span>
  )
}

export { ProjectStatusBadge }
