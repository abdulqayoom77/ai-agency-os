"use client"

import { SidebarTrigger } from "@/components/ui/sidebar"
import { CommandPaletteTrigger } from "@/components/layout/command-palette-trigger"
import { ThemeToggle } from "@/components/layout/theme-toggle"

function TopNavigation() {
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border/40 bg-background/80 backdrop-blur-xl px-4 md:px-6">
      <SidebarTrigger className="-ml-1 md:hidden" />
      <div className="flex-1" />
      <CommandPaletteTrigger />
      <ThemeToggle />
    </header>
  )
}

export { TopNavigation }
