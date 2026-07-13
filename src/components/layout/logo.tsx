"use client"

import Link from "next/link"
import { CommandIcon } from "lucide-react"

function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="group relative flex h-12 items-center justify-between px-3 text-sidebar-foreground transition-all duration-200 hover:opacity-80"
    >
      <div className="absolute inset-x-3 top-0 h-[3px] rounded-b-full bg-gradient-to-r from-primary/60 to-primary/30" />
      <kbd className="flex items-center gap-0.5 rounded-md border border-sidebar-border/50 bg-sidebar-accent/50 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground/70 group-data-[collapsible=icon]:hidden">
        <CommandIcon className="size-2.5" />
        K
      </kbd>
      <span className="text-sm font-semibold tracking-tight group-data-[collapsible=icon]:hidden">
        AI Agency
      </span>
    </Link>
  )
}

export { Logo }
