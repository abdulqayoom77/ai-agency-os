"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import {
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import type { NavigationItem } from "@/types/navigation"

function NavItem({ item }: { item: NavigationItem }) {
  const pathname = usePathname()
  const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)

  if (item.comingSoon) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton
          isActive={false}
          tooltip={item.label}
          disabled
          className="cursor-not-allowed opacity-30"
        >
          <item.icon />
          <span>{item.label}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    )
  }

  return (
    <SidebarMenuItem className="relative">
      {isActive && (
        <motion.div
          layoutId="sidebar-active"
          className="absolute inset-0 rounded-lg bg-sidebar-accent-active"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      <SidebarMenuButton
        isActive={isActive}
        tooltip={item.label}
        render={<Link href={item.href} />}
        className="relative z-10 transition-colors duration-150"
      >
        <item.icon />
        <span>{item.label}</span>
        {item.shortcut && (
          <kbd className="ml-auto rounded border border-border/40 bg-background/50 px-1 py-0.5 text-[9px] font-medium text-muted-foreground/40 opacity-0 transition-opacity group-hover/menu-button:opacity-100 group-data-[collapsible=icon]:hidden">
            {item.shortcut}
          </kbd>
        )}
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

export { NavItem }
