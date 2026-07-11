"use client"

import { PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { CommandPaletteTrigger } from "@/components/layout/command-palette-trigger"
import { ThemeToggle } from "@/components/layout/theme-toggle"

function TopNavigation() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1 md:hidden" />
      <Separator orientation="vertical" className="mr-2 h-4 md:hidden" />
      <Button variant="default" size="sm" disabled>
        <PlusIcon />
        New
      </Button>
      <div className="flex-1" />
      <CommandPaletteTrigger />
      <Separator orientation="vertical" className="h-4" />
      <ThemeToggle />
    </header>
  )
}

export { TopNavigation }
