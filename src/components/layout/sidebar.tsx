"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { Logo } from "@/components/layout/logo"
import { NavItem } from "@/components/layout/nav-item"
import { UserMenu } from "@/components/layout/user-menu"
import { QuickActions } from "@/components/layout/quick-actions"
import { RecentProjects } from "@/components/layout/recent-projects"
import { mainNavigation } from "@/config/navigation"

function SidebarSectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="px-3 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/30 group-data-[collapsible=icon]:hidden">
      {children}
    </h4>
  )
}

function DashboardSidebar({
  projects,
  clients,
}: {
  projects: { id: string; name: string }[]
  clients: { id: string; name: string }[]
}) {
  return (
    <Sidebar className="bg-sidebar/80 backdrop-blur-xl border-r border-sidebar-border/50">
      <SidebarHeader className="p-0">
        <Logo href="/dashboard" />
      </SidebarHeader>

      <div className="mx-3 h-px bg-gradient-to-r from-transparent via-sidebar-border/50 to-transparent" />

      <SidebarContent className="gap-0 flex flex-col">
        <div className="flex flex-col mt-1 min-h-0">
          <SidebarSectionLabel>Menu</SidebarSectionLabel>
          <SidebarMenu>
            {mainNavigation.map((item) => (
              <NavItem key={item.href} item={item} />
            ))}
          </SidebarMenu>

          <SidebarSeparator className="mx-3 my-1" />

          <SidebarSectionLabel>Projects</SidebarSectionLabel>
          <RecentProjects projects={projects} />

          <SidebarSeparator className="mx-3 my-1" />

          <SidebarSectionLabel>Quick Actions</SidebarSectionLabel>
          <QuickActions projects={projects} clients={clients} />
        </div>
      </SidebarContent>
      <div className="h-2" />
      <SidebarSeparator className="mx-3" />
      <SidebarFooter className="pb-2 pt-1">
        <SidebarMenu>
          <UserMenu />
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

export { DashboardSidebar }
