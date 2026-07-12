import Link from "next/link"
import {
  UsersIcon,
  FolderKanbanIcon,
  CheckSquareIcon,
  SparklesIcon,
} from "lucide-react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const actions = [
  { label: "New Client", icon: UsersIcon, href: "/clients", disabled: false },
  { label: "New Project", icon: FolderKanbanIcon, href: "/projects", disabled: true },
  { label: "New Task", icon: CheckSquareIcon, href: "/tasks", disabled: true },
  { label: "AI Chat", icon: SparklesIcon, href: "/ai", disabled: true },
]

function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          {actions.map((action) => (
            <Button
              key={action.label}
              variant="outline"
              className="justify-start gap-2"
              disabled={action.disabled}
              nativeButton={action.disabled}
              render={action.disabled ? undefined : <Link href={action.href} />}
            >
              <action.icon className="size-4" />
              {action.label}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export { QuickActions }
