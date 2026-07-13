"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { Logo } from "@/components/layout/logo"
import { NavItem } from "@/components/layout/nav-item"
import { UserMenu } from "@/components/layout/user-menu"
import { mainNavigation, bottomNavigation } from "@/config/navigation"

const workspaceItems = mainNavigation.filter((item) =>
  ["/dashboard", "/clients", "/projects", "/tasks"].includes(item.href)
)

const aiItems = mainNavigation.filter((item) =>
  ["/ai"].includes(item.href)
)

function SidebarSectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 px-3 pb-1.5 pt-3 group-data-[collapsible=icon]:hidden">
      <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground/40">
        {children}
      </span>
    </div>
  )
}

function DashboardSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="pb-1">
        <Logo />
      </SidebarHeader>
      <SidebarSeparator className="mx-3" />
      <SidebarContent>
        <SidebarGroup className="pt-0.5">
          <SidebarSectionLabel>Workspace</SidebarSectionLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {workspaceItems.map((item) => (
                <NavItem key={item.href} item={item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarSectionLabel>Intelligence</SidebarSectionLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {aiItems.map((item) => (
                <NavItem key={item.href} item={item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarSeparator className="mx-3" />
      <SidebarFooter className="pb-2">
        <SidebarMenu>
          {bottomNavigation.map((item) => (
            <NavItem key={item.href} item={item} />
          ))}
          <UserMenu />
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

export { DashboardSidebar }
