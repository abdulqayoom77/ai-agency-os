import { Badge } from "@/components/ui/badge"
import { CLIENT_STATUS_CONFIG } from "@/lib/validations/client"
import type { ClientStatus } from "@/lib/validations/client"

const statusStyles: Record<ClientStatus, string> = {
  ACTIVE: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
  INACTIVE: "bg-muted/50 text-muted-foreground/70 border-border/50",
  LEAD: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
}

function StatusBadge({ status }: { status: ClientStatus }) {
  const config = CLIENT_STATUS_CONFIG[status]

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusStyles[status]}`}
    >
      <span className={`mr-1.5 size-1.5 rounded-full ${
        status === "ACTIVE" ? "bg-emerald-500" :
        status === "LEAD" ? "bg-amber-500" :
        "bg-muted-foreground/40"
      }`} />
      {config.label}
    </span>
  )
}

export { StatusBadge }
