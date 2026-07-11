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
    href: "/",
    icon: LayoutDashboardIcon,
  },
  {
    label: "Clients",
    href: "/clients",
    icon: UsersIcon,
    comingSoon: true,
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
