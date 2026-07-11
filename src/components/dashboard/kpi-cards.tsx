import {
  UsersIcon,
  FolderKanbanIcon,
  CheckSquareIcon,
  DollarSignIcon,
} from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"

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

function KpiCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi) => (
        <StatCard
          key={kpi.label}
          label={kpi.label}
          value={kpi.value}
          icon={kpi.icon}
          trend={kpi.trend}
          trendDirection={kpi.trendDirection}
        />
      ))}
    </div>
  )
}

export { KpiCards }
