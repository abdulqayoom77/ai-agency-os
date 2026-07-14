"use client"

import { motion } from "framer-motion"
import {
  SparklesIcon,
  UsersIcon,
  AlertTriangleIcon,
  CalendarIcon,
} from "lucide-react"
import { pageItemVariants } from "@/lib/animations"

type AiAlert = {
  text: string
  icon: "users" | "alert" | "calendar"
  color: string
}

const iconMap = {
  users: UsersIcon,
  alert: AlertTriangleIcon,
  calendar: CalendarIcon,
}

function AiNeedsAttention({ alerts }: { alerts: AiAlert[] }) {
  return (
    <motion.div
      variants={pageItemVariants}
      className="flex flex-col rounded-xl bg-background/80 backdrop-blur-xl ring-1 ring-border/50 shadow-sm shadow-black/20 p-5 dark:shadow-black/40 dark:ring-white/8 lg:col-span-2"
    >
      <div className="flex items-center gap-2.5">
        <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-[#8b5cf6] shadow-md shadow-primary/20">
          <SparklesIcon className="h-4 w-4 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold tracking-tight">Needs Attention</h3>
          <p className="text-xs text-muted-foreground/70">AI-powered insights</p>
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-2">
        {alerts.length === 0 && (
          <div className="flex items-center gap-3 rounded-xl border border-border/30 bg-muted/20 p-3">
            <p className="flex-1 text-[13px] leading-relaxed text-foreground/80">
              All caught up! No issues detected.
            </p>
          </div>
        )}
        {alerts.map((alert) => {
          const Icon = iconMap[alert.icon]
          return (
            <div
              key={alert.text}
              className="group flex items-start gap-3 rounded-xl border border-border/30 bg-muted/20 p-3 transition-all duration-200 hover:border-border/60 hover:bg-muted/40"
            >
              <div className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted/50`}>
                <Icon className={`h-3.5 w-3.5 ${alert.color}`} />
              </div>
              <p className="flex-1 text-[13px] leading-relaxed text-foreground/80">
                {alert.text}
              </p>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}

export { AiNeedsAttention }
