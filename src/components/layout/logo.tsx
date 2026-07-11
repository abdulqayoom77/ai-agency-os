import Link from "next/link"
import { siteConfig } from "@/config/site"

function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 px-2 py-1.5 text-sidebar-foreground transition-colors hover:text-sidebar-accent-foreground"
    >
      <div className="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
        <span className="text-sm font-bold">AI</span>
      </div>
      <span className="truncate text-base font-semibold group-data-[collapsible=icon]:hidden">
        {siteConfig.name}
      </span>
    </Link>
  )
}

export { Logo }
