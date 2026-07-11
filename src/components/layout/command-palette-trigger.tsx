"use client"

import { Button } from "@/components/ui/button"
import { SearchIcon } from "lucide-react"

function CommandPaletteTrigger() {
  return (
    <Button
      variant="outline"
      size="sm"
      className="h-8 w-48 justify-start gap-2 text-muted-foreground"
      disabled
    >
      <SearchIcon className="size-4 shrink-0" />
      <span className="truncate">Search...</span>
      <kbd className="pointer-events-none ml-auto inline-flex h-5 select-none items-center gap-0.5 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
        <span className="text-xs">⌘</span>K
      </kbd>
    </Button>
  )
}

export { CommandPaletteTrigger }
