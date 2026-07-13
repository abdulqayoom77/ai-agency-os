"use client"

import { motion } from "framer-motion"
import { ClockIcon } from "lucide-react"
import { pageItemVariants } from "@/lib/animations"
import { cn } from "@/lib/utils"

const deadlines = [
  {
    project: "Website Redesign",
    client: "Acme Corp",
    due: "Tomorrow",
    urgency: "high" as const,
  },
  {
    project: "Mobile App MVP",
    client: "TechStart",
    due: "Friday",
    urgency: "medium" as const,
  },
  {
    project: "Brand Guidelines",
    client: "Design Studio",
    due: "Next week",
    urgency: "low" as const,
  },
]

const urgencyColors = {
  high: "text-rose-500 bg-rose-500/10",
  medium: "text-amber-500 bg-amber-500/10",
  low: "text-muted-foreground/60 bg-muted/50",
}

function UpcomingDeadlines() {
  return (
    <motion.div
      variants={pageItemVariants}
      className="flex flex-col rounded-2xl border border-border/50 bg-card p-5 shadow-sm lg:col-span-2"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold tracking-tight">Upcoming Deadlines</h3>
        <ClockIcon className="h-4 w-4 text-muted-foreground/40" />
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-2">
        {deadlines.map((deadline) => (
          <div
            key={deadline.project}
            className="flex items-center gap-3 rounded-xl border border-border/30 bg-muted/20 p-3 transition-all duration-200 hover:border-border/60 hover:bg-muted/40"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-foreground/90">
                {deadline.project}
              </p>
              <p className="text-xs text-muted-foreground/50">{deadline.client}</p>
            </div>
            <span
              className={cn(
                "shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium",
                urgencyColors[deadline.urgency]
              )}
            >
              {deadline.due}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export { UpcomingDeadlines }
