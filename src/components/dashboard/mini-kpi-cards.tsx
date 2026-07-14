"use client"

import { motion } from "framer-motion"
import {
  UsersIcon,
  FolderKanbanIcon,
  CheckSquareIcon,
} from "lucide-react"
import { pageItemVariants } from "@/lib/animations"

type Kpis = {
  clientCount: number
  projectCount: number
  taskCount: number
}

function MiniKpiCards({ kpis }: { kpis: Kpis }) {
  const cards = [
    {
      label: "Clients",
      value: kpis.clientCount,
      icon: UsersIcon,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Projects",
      value: kpis.projectCount,
      icon: FolderKanbanIcon,
      color: "text-info",
      bg: "bg-info/10",
    },
    {
      label: "Tasks",
      value: kpis.taskCount,
      icon: CheckSquareIcon,
      color: "text-success",
      bg: "bg-success/10",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      {cards.map((kpi, i) => (
        <motion.div
          key={kpi.label}
          variants={pageItemVariants}
          custom={i}
          className="group rounded-xl border border-border/40 bg-card p-4 shadow-sm shadow-black/20 transition-all duration-200 hover:border-border/70 hover:shadow-md dark:shadow-black/40 dark:ring-1 dark:ring-white/8 dark:hover:ring-white/12"
        >
          <div className="flex items-center justify-between">
            <div className={`flex size-8 items-center justify-center rounded-lg ${kpi.bg}`}>
              <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
            </div>
          </div>
          <div className="mt-3">
            <p className="font-mono text-xl font-semibold tracking-tight tabular-nums text-foreground">
              {kpi.value}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground/70">{kpi.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export { MiniKpiCards }
