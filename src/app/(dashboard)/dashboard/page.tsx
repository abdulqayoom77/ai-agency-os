import { PageContainer } from "@/components/shared/page-container"
import { SectionHeader } from "@/components/shared/section-header"
import { DashboardGrid } from "@/components/shared/dashboard-grid"
import { DashboardHero } from "@/components/dashboard/dashboard-hero"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { ActivityCard } from "@/components/dashboard/activity-card"
import { AiInsightsCard } from "@/components/dashboard/ai-insights-card"

export default function DashboardPage() {
  return (
    <PageContainer>
      <DashboardHero
        title="Welcome back"
        description="Here's what's happening with your agency today."
      />

      <KpiCards />

      <SectionHeader title="Overview" />
      <DashboardGrid>
        <QuickActions />
        <div className="md:col-span-2">
          <ActivityCard />
        </div>
      </DashboardGrid>

      <SectionHeader title="AI Insights" />
      <AiInsightsCard />
    </PageContainer>
  )
}
