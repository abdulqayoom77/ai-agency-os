"use client"

import { motion } from "framer-motion"
import {
  UserPlusIcon,
  CheckCircle2Icon,
  CheckSquareIcon,
  CreditCardIcon,
} from "lucide-react"
import { pageItemVariants } from "@/lib/animations"

const activities = [
  {
    icon: UserPlusIcon,
    text: "New client added",
    detail: "Acme Corp",
    time: "2h ago",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: CheckCircle2Icon,
    text: "Project completed",
    detail: "Website Redesign",
    time: "5h ago",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    icon: CheckSquareIcon,
    text: "Task completed",
    detail: "Review proposals",
    time: "1d ago",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: CreditCardIcon,
    text: "Invoice paid",
    detail: "#INV-0042",
    time: "2d ago",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
]

function RecentActivity() {
  return (
    <motion.div
      variants={pageItemVariants}
      className="flex flex-col rounded-2xl border border-border/50 bg-card p-5 shadow-sm lg:col-span-3"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold tracking-tight">Recent Activity</h3>
        <button className="text-xs font-medium text-muted-foreground/60 transition-colors hover:text-foreground">
          View all
        </button>
      </div>

      <div className="mt-4 flex flex-col">
        {activities.map((activity, index) => (
          <div key={activity.text + activity.detail}>
            <div className="group flex items-center gap-3 rounded-lg py-2.5 transition-colors duration-150 hover:bg-muted/30 -mx-2 px-2">
              <div className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${activity.bg}`}>
                <activity.icon className={`h-4 w-4 ${activity.color}`} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground/90">{activity.text}</p>
                <p className="text-xs text-muted-foreground/50">{activity.detail}</p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground/40">
                {activity.time}
              </span>
            </div>
            {index < activities.length - 1 && (
              <div className="mx-2 border-b border-border/20" />
            )}
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export { RecentActivity }
