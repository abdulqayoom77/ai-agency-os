import type { LucideIcon } from "lucide-react"

export interface NavigationItem {
  label: string
  href: string
  icon: LucideIcon
  comingSoon?: boolean
  badge?: string
  shortcut?: string
}
