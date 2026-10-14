import { PageContainer } from "@/components/shared/page-container"
import { GreetingSection } from "@/components/dashboard/greeting-section"
import { TaskStatsCard } from "@/components/dashboard/task-stats-card"
import { AiNeedsAttention } from "@/components/dashboard/ai-needs-attention"
import { MiniKpiCards } from "@/components/dashboard/mini-kpi-cards"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { UpcomingDeadlines } from "@/components/dashboard/upcoming-deadlines"
import { CmdKTip } from "@/components/dashboard/cmd-k-tip"
import { AIInsights } from "@/components/ai/ai-insights"
import { AISearch } from "@/components/ai/ai-search"
import { getDashboardData } from "@/lib/dashboard/actions"

export default async function DashboardPage() {
  const data = await getDashboardData()

  return (
    <PageContainer>
      <GreetingSection userName={data.user.name} />

      <AISearch />

      <div className="grid gap-4 lg:grid-cols-5">
        <TaskStatsCard taskStats={data.taskStats} completionRate={data.kpis.taskCompletionRate} />
        <AiNeedsAttention alerts={data.aiAlerts} />
      </div>

      <MiniKpiCards kpis={data.kpis} />

      <div className="grid gap-4 lg:grid-cols-5">
        <RecentActivity activities={data.recentActivity} />
        <div className="flex flex-col gap-4 lg:col-span-2">
          <UpcomingDeadlines deadlines={data.upcomingDeadlines} />
          <AIInsights />
          <CmdKTip />
        </div>
      </div>
    </PageContainer>
  )
}
