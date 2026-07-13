"use client"

import Link from "next/link"
import { siteConfig } from "@/config/site"
import { ChevronDownIcon } from "lucide-react"

function Logo() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2.5 px-2 py-2 text-sidebar-foreground transition-all duration-200 hover:opacity-80"
    >
      <div className="relative flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary via-primary/90 to-[#8b5cf6] text-white shadow-md shadow-primary/20 transition-shadow duration-200 group-hover:shadow-lg group-hover:shadow-primary/25">
        <span className="text-xs font-bold tracking-tight">AI</span>
        <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-success ring-[2px] ring-sidebar" />
      </div>
      <div className="flex flex-1 items-center group-data-[collapsible=icon]:hidden">
        <span className="text-[13px] font-semibold leading-tight tracking-tight">
          {siteConfig.name}
        </span>
        <ChevronDownIcon className="ml-1 size-3 text-muted-foreground/40" />
      </div>
    </Link>
  )
}

export { Logo }
