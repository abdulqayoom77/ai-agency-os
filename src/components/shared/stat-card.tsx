import type { LucideIcon } from "lucide-react"
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
} from "@/components/ui/card"

function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  trendDirection,
}: {
  label: string
  value: string
  icon: LucideIcon
  trend?: string
  trendDirection?: "up" | "down"
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold tracking-tight">
          {value}
        </CardTitle>
        <CardDescription>{label}</CardDescription>
        <CardAction>
          <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
            <Icon className="size-4 text-muted-foreground" />
          </div>
        </CardAction>
      </CardHeader>
      {trend && trendDirection && (
        <CardContent>
          <div className="flex items-center gap-1 text-xs">
            {trendDirection === "up" ? (
              <ArrowUpIcon className="size-3 text-green-600 dark:text-green-400" />
            ) : (
              <ArrowDownIcon className="size-3 text-red-600 dark:text-red-400" />
            )}
            <span
              className={cn(
                "font-medium",
                trendDirection === "up"
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              )}
            >
              {trend}
            </span>
            <span className="text-muted-foreground">from last month</span>
          </div>
        </CardContent>
      )}
    </Card>
  )
}

export { StatCard }
