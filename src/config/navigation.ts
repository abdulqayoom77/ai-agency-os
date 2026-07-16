import type { NavigationItem } from "@/types/navigation"
import {
  LayoutDashboardIcon,
  UsersIcon,
  FolderKanbanIcon,
  CheckSquareIcon,
  BookOpenIcon,
  FolderOpenIcon,
  SparklesIcon,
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
    shortcut: "G P",
  },
  {
    label: "Tasks",
    href: "/tasks",
    icon: CheckSquareIcon,
    shortcut: "G T",
  },
  {
    label: "Files",
    href: "/files",
    icon: FolderOpenIcon,
    shortcut: "G F",
  },
  {
    label: "Knowledge Base",
    href: "/knowledge-base",
    icon: BookOpenIcon,
    shortcut: "G K",
  },
  {
    label: "Prompt Templates",
    href: "/prompt-templates",
    icon: SparklesIcon,
    shortcut: "G L",
  },
]
