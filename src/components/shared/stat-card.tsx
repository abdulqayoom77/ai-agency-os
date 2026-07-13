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
        <CardTitle className="font-mono text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          {value}
        </CardTitle>
        <CardDescription>{label}</CardDescription>
        <CardAction>
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 transition-colors duration-200 group-hover/card:bg-primary/15">
            <Icon className="size-5 text-primary" />
          </div>
        </CardAction>
      </CardHeader>
      {trend && trendDirection && (
        <CardContent>
          <div className="flex items-center gap-1.5 text-xs">
            {trendDirection === "up" ? (
              <ArrowUpIcon className="size-3.5 text-success" />
            ) : (
              <ArrowDownIcon className="size-3.5 text-destructive" />
            )}
            <span
              className={cn(
                "font-medium",
                trendDirection === "up"
                  ? "text-success"
                  : "text-destructive"
              )}
            >
              {trend}
            </span>
            <span className="text-muted-foreground/60">from last month</span>
          </div>
        </CardContent>
      )}
    </Card>
  )
}

export { StatCard }
