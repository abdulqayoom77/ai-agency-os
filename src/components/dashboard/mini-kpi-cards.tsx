"use client"

import { motion } from "framer-motion"
import {
  UsersIcon,
  FolderKanbanIcon,
  CheckSquareIcon,
  DollarSignIcon,
  ArrowUpIcon,
} from "lucide-react"
import { pageItemVariants } from "@/lib/animations"
import { cn } from "@/lib/utils"

const kpis = [
  {
    label: "Clients",
    value: "12",
    icon: UsersIcon,
    trend: "+3",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    label: "Projects",
    value: "8",
    icon: FolderKanbanIcon,
    trend: "+2",
    color: "text-violet-500",
    bg: "bg-violet-500/10",
  },
  {
    label: "Tasks",
    value: "64",
    icon: CheckSquareIcon,
    trend: "+18%",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    label: "Revenue",
    value: "$24.5k",
    icon: DollarSignIcon,
    trend: "+12%",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
]

function MiniKpiCards() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {kpis.map((kpi, i) => (
        <motion.div
          key={kpi.label}
          variants={pageItemVariants}
          custom={i}
          className="group rounded-xl border border-border/40 bg-card p-4 shadow-sm transition-all duration-200 hover:border-border/70 hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className={`flex size-8 items-center justify-center rounded-lg ${kpi.bg}`}>
              <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
            </div>
            <span className="flex items-center gap-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <ArrowUpIcon className="h-3 w-3" />
              {kpi.trend}
            </span>
          </div>
          <div className="mt-3">
            <p className="font-mono text-xl font-semibold tracking-tight text-foreground">
              {kpi.value}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground/60">{kpi.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export { MiniKpiCards }
