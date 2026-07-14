"use client"

import { motion } from "framer-motion"
import { ClockIcon } from "lucide-react"
import { pageItemVariants } from "@/lib/animations"
import { cn } from "@/lib/utils"

type Deadline = {
  taskTitle: string
  projectName: string
  dueDate: Date
  urgency: "high" | "medium" | "low"
}

const urgencyColors = {
  high: "text-rose-500 bg-rose-500/10",
  medium: "text-amber-500 bg-amber-500/10",
  low: "text-muted-foreground/70 bg-muted/50",
}

function formatDueDate(date: Date): string {
  const now = new Date()
  const diffMs = date.getTime() - now.getTime()
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))
  if (diffDays === 0) return "Today"
  if (diffDays === 1) return "Tomorrow"
  if (diffDays <= 7) return `In ${diffDays} days`
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

function UpcomingDeadlines({ deadlines }: { deadlines: Deadline[] }) {
  return (
    <motion.div
      variants={pageItemVariants}
      className="flex flex-col rounded-xl bg-card border border-border/80 shadow-sm shadow-black/20 p-5 dark:shadow-black/40 dark:ring-1 dark:ring-white/8 lg:col-span-2"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold tracking-tight">Upcoming Deadlines</h3>
        <ClockIcon className="h-4 w-4 text-muted-foreground/60" />
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-2">
        {deadlines.length === 0 && (
          <p className="text-sm text-muted-foreground/70 py-4 text-center">No upcoming deadlines</p>
        )}
        {deadlines.map((deadline) => (
          <div
            key={deadline.taskTitle}
            className="flex items-center gap-3 rounded-xl border border-border/30 bg-muted/20 p-3 transition-all duration-200 hover:border-border/60 hover:bg-muted/40"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-foreground/90">
                {deadline.taskTitle}
              </p>
              <p className="text-xs text-muted-foreground/70">{deadline.projectName}</p>
            </div>
            <span
              className={cn(
                "shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium",
                urgencyColors[deadline.urgency]
              )}
            >
              {formatDueDate(deadline.dueDate)}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export { UpcomingDeadlines }
