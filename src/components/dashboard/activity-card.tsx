import {
  UserPlusIcon,
  CheckCircle2Icon,
  CheckSquareIcon,
  CreditCardIcon,
} from "lucide-react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const activities = [
  {
    icon: UserPlusIcon,
    text: "New client added: Acme Corp",
    time: "2 hours ago",
  },
  {
    icon: CheckCircle2Icon,
    text: "Project completed: Website Redesign",
    time: "5 hours ago",
  },
  {
    icon: CheckSquareIcon,
    text: "Task completed: Review proposals",
    time: "1 day ago",
  },
  {
    icon: CreditCardIcon,
    text: "Invoice paid: #INV-0042",
    time: "2 days ago",
  },
]

function ActivityCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col">
          {activities.map((activity, index) => (
            <div key={activity.text}>
              <div className="flex items-center gap-3 py-2.5">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                  <activity.icon className="size-4 text-muted-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">{activity.text}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {activity.time}
                </span>
              </div>
              {index < activities.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export { ActivityCard }
