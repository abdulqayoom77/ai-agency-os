import { cn } from "@/lib/utils"
import { CLIENT_STATUS_CONFIG } from "@/lib/validations/client"
import type { ClientStatus } from "@/lib/validations/client"

const variantStyles = {
  success:
    "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  secondary:
    "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400",
  default:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
} as const

function StatusBadge({ status }: { status: ClientStatus }) {
  const config = CLIENT_STATUS_CONFIG[status]

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        variantStyles[config.variant]
      )}
    >
      {config.label}
    </span>
  )
}

export { StatusBadge }
