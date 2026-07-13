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

  return (
    <SidebarMenuItem className="relative">
      {isActive && (
        <motion.div
          layoutId="sidebar-active"
          className="absolute -left-2 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-primary shadow-sm shadow-primary/30 z-10"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      <SidebarMenuButton
        isActive={isActive}
        tooltip={item.label}
        render={<Link href={item.href} />}
        className="relative z-10 transition-all duration-150 data-active:bg-sidebar-accent-active data-active:text-primary data-active:font-medium [&_svg]:data-active:text-primary [&_svg]:data-active:stroke-[2.5]"
      >
        <item.icon />
        <span>{item.label}</span>
        {item.shortcut && (
          <kbd className="ml-auto rounded border border-border/40 bg-background/50 px-1 py-0.5 text-[9px] font-medium text-muted-foreground/60 group-data-[collapsible=icon]:hidden">
            {item.shortcut}
          </kbd>
        )}
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

export { NavItem }
