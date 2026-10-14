"use client"

import { motion } from "framer-motion"
import {
  UserPlusIcon,
  FolderPlusIcon,
  CheckSquareIcon,
} from "lucide-react"
import { pageItemVariants } from "@/lib/animations"

type Activity = {
  type: "client" | "project" | "task"
  label: string
  detail: string
  timestamp: Date
}

const iconMap = {
  client: { icon: UserPlusIcon, color: "text-primary", bg: "bg-primary/10" },
  project: { icon: FolderPlusIcon, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  task: { icon: CheckSquareIcon, color: "text-blue-500", bg: "bg-blue-500/10" },
}

function formatTimeAgo(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMin = Math.floor(diffMs / 60000)
  if (diffMin < 1) return "Just now"
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHrs = Math.floor(diffMin / 60)
  if (diffHrs < 24) return `${diffHrs}h ago`
  const diffDays = Math.floor(diffHrs / 24)
  return `${diffDays}d ago`
}

function RecentActivity({ activities }: { activities: Activity[] }) {
  return (
    <motion.div
      variants={pageItemVariants}
      className="flex flex-col h-full rounded-2xl border border-border/50 bg-card p-5 shadow-sm shadow-black/20 dark:shadow-black/40 dark:ring-1 dark:ring-white/8 lg:col-span-3"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold tracking-tight">Recent Activity</h3>
      </div>

      <div className="mt-4 flex flex-col">
        {activities.length === 0 && (
          <p className="text-sm text-muted-foreground/70 py-4 text-center">No recent activity</p>
        )}
        {activities.map((activity, index) => {
          const style = iconMap[activity.type]
          return (
            <div key={activity.detail + activity.timestamp.toString()}>
              <div className="group flex items-center gap-3 rounded-lg py-2.5 transition-colors duration-150 hover:bg-muted/30 -mx-2 px-2">
                <div className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${style.bg}`}>
                  <style.icon className={`h-4 w-4 ${style.color}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground/90">{activity.label}</p>
                  <p className="text-xs text-muted-foreground/70">{activity.detail}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground/60">
                  {formatTimeAgo(activity.timestamp)}
                </span>
              </div>
              {index < activities.length - 1 && (
                <div className="mx-2 border-b border-border/20" />
              )}
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}

export { RecentActivity }
