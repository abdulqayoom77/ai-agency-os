import { PageContainer } from "@/components/shared/page-container"
import { GreetingSection } from "@/components/dashboard/greeting-section"
import { RevenueOverview } from "@/components/dashboard/revenue-overview"
import { AiNeedsAttention } from "@/components/dashboard/ai-needs-attention"
import { MiniKpiCards } from "@/components/dashboard/mini-kpi-cards"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { UpcomingDeadlines } from "@/components/dashboard/upcoming-deadlines"
import { CmdKTip } from "@/components/dashboard/cmd-k-tip"

export default function DashboardPage() {
  return (
    <PageContainer>
      <GreetingSection />

      <div className="grid gap-4 lg:grid-cols-5">
        <RevenueOverview />
        <AiNeedsAttention />
      </div>

      <MiniKpiCards />

      <div className="grid gap-4 lg:grid-cols-5">
        <RecentActivity />
        <div className="flex flex-col gap-4 lg:col-span-2">
          <UpcomingDeadlines />
          <CmdKTip />
        </div>
      </div>
    </PageContainer>
  )
}
