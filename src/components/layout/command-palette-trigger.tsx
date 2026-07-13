"use client"

import { Button } from "@/components/ui/button"
import { SearchIcon } from "lucide-react"

function CommandPaletteTrigger() {
  return (
    <Button
      variant="outline"
      size="sm"
      className="h-8 w-56 justify-start gap-2.5 rounded-lg border-border/50 bg-muted/30 text-muted-foreground transition-colors duration-150 hover:bg-muted/50 hover:text-foreground"
      disabled
    >
      <SearchIcon className="size-4 shrink-0" />
      <span className="flex-1 truncate text-left text-sm">Search anything...</span>
      <kbd className="pointer-events-none inline-flex h-5 shrink-0 select-none items-center gap-0.5 rounded-md border border-border/50 bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground/70">
        <span className="text-xs">⌘</span>K
      </kbd>
    </Button>
  )
}

export { CommandPaletteTrigger }
