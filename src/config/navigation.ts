import type { NavigationItem } from "@/types/navigation"
import {
  LayoutDashboardIcon,
  UsersIcon,
  FolderKanbanIcon,
  CheckSquareIcon,
  CalendarIcon,
  SparklesIcon,
  SettingsIcon,
} from "lucide-react"

export const mainNavigation: NavigationItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboardIcon,
    shortcut: "G D",
  },
  {
    label: "Clients",
    href: "/clients",
    icon: UsersIcon,
    shortcut: "G C",
  },
  {
    label: "Projects",
    href: "/projects",
    icon: FolderKanbanIcon,
    comingSoon: true,
  },
  {
    label: "Tasks",
    href: "/tasks",
    icon: CheckSquareIcon,
    comingSoon: true,
  },
  {
    label: "Calendar",
    href: "/calendar",
    icon: CalendarIcon,
    comingSoon: true,
  },
  {
    label: "AI Assistant",
    href: "/ai",
    icon: SparklesIcon,
    comingSoon: true,
    shortcut: "G A",
  },
]

export const bottomNavigation: NavigationItem[] = [
  {
    label: "Settings",
    href: "/settings",
    icon: SettingsIcon,
    comingSoon: true,
  },
]
