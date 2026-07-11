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
  { label: "New Client", icon: UsersIcon },
  { label: "New Project", icon: FolderKanbanIcon },
  { label: "New Task", icon: CheckSquareIcon },
  { label: "AI Chat", icon: SparklesIcon },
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
              disabled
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
