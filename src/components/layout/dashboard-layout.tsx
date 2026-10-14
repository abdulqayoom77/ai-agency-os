"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { DashboardSidebar } from "@/components/layout/sidebar"
import { TopNavigation } from "@/components/layout/top-navigation"
import { DemoBanner, DemoGuard } from "@/components/demo/demo-mode"

function DashboardLayout({
  children,
  projects,
  clients,
  demo = false,
}: {
  children: React.ReactNode
  projects: { id: string; name: string }[]
  clients: { id: string; name: string }[]
  demo?: boolean
}) {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <DashboardSidebar projects={projects} clients={clients} />
        <SidebarInset>
          {demo && <DemoBanner />}
          <TopNavigation />
            <main className="flex-1 overflow-auto bg-background bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/[0.03] via-transparent to-transparent">
              <div className="mx-auto w-full max-w-[1400px] 2xl:max-w-[1600px] px-4 py-4 md:px-6 md:py-5 lg:px-8 lg:py-6">
                {children}
              </div>
            </main>
        </SidebarInset>
      </SidebarProvider>
      {demo && <DemoGuard />}
    </TooltipProvider>
  )
}

export { DashboardLayout }
