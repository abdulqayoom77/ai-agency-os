import { Badge } from "@/components/ui/badge"
import { CLIENT_STATUS_CONFIG } from "@/lib/validations/client"
import type { ClientStatus } from "@/lib/validations/client"

function StatusBadge({ status }: { status: ClientStatus }) {
  const config = CLIENT_STATUS_CONFIG[status]

  return (
    <Badge variant={config.variant}>
      {config.label}
    </Badge>
  )
}

export { StatusBadge }
