"use client"

import { motion } from "framer-motion"
import {
  UsersIcon,
  FolderKanbanIcon,
  CheckSquareIcon,
  DollarSignIcon,
} from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"
import { stagger, duration, easing } from "@/lib/animations"

const kpis = [
  {
    label: "Total Clients",
    value: "12",
    icon: UsersIcon,
    trend: "+3 this month",
    trendDirection: "up" as const,
  },
  {
    label: "Active Projects",
    value: "8",
    icon: FolderKanbanIcon,
    trend: "+2 this week",
    trendDirection: "up" as const,
  },
  {
    label: "Tasks Completed",
    value: "64",
    icon: CheckSquareIcon,
    trend: "+18% from last month",
    trendDirection: "up" as const,
  },
  {
    label: "Revenue",
    value: "$24.5k",
    icon: DollarSignIcon,
    trend: "+12% from last month",
    trendDirection: "up" as const,
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * stagger.normal,
      duration: duration.moderate,
      ease: easing.easeOut,
    },
  }),
}

function KpiCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi, i) => (
        <motion.div
          key={kpi.label}
          variants={cardVariants}
          custom={i}
          initial="hidden"
          animate="visible"
        >
          <StatCard
            label={kpi.label}
            value={kpi.value}
            icon={kpi.icon}
            trend={kpi.trend}
            trendDirection={kpi.trendDirection}
          />
        </motion.div>
      ))}
    </div>
  )
}

export { KpiCards }
