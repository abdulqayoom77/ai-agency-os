"use client"

import { motion } from "framer-motion"
import {
  SparklesIcon,
  AlertCircleIcon,
  UsersIcon,
  DollarSignIcon,
  CalendarIcon,
} from "lucide-react"
import { pageItemVariants } from "@/lib/animations"

const alerts = [
  {
    icon: UsersIcon,
    text: "3 clients haven't been contacted in 30+ days",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    icon: DollarSignIcon,
    text: "Project budget alerts for 2 active projects",
    color: "text-rose-500",
    bg: "bg-rose-500/10",
  },
  {
    icon: CalendarIcon,
    text: "Schedule team review for Q3 goals",
    color: "text-primary",
    bg: "bg-primary/10",
  },
]

function AiNeedsAttention() {
  return (
    <motion.div
      variants={pageItemVariants}
      className="flex flex-col rounded-2xl border border-border/50 bg-card p-5 shadow-sm lg:col-span-2"
    >
      <div className="flex items-center gap-2.5">
        <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-[#8b5cf6] shadow-md shadow-primary/20">
          <SparklesIcon className="h-4 w-4 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold tracking-tight">Needs Attention</h3>
          <p className="text-xs text-muted-foreground/60">AI-powered insights</p>
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-2">
        {alerts.map((alert) => (
          <div
            key={alert.text}
            className="group flex items-start gap-3 rounded-xl border border-border/30 bg-muted/20 p-3 transition-all duration-200 hover:border-border/60 hover:bg-muted/40"
          >
            <div className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg ${alert.bg}`}>
              <alert.icon className={`h-3.5 w-3.5 ${alert.color}`} />
            </div>
            <p className="flex-1 text-[13px] leading-relaxed text-foreground/80">
              {alert.text}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 border-t border-border/30 pt-3">
        <button className="flex items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-primary/80">
          Open AI Studio
          <span className="text-primary/40">→</span>
        </button>
      </div>
    </motion.div>
  )
}

export { AiNeedsAttention }
