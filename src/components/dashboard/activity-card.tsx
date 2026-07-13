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

const activities = [
  {
    icon: UserPlusIcon,
    text: "New client added: Acme Corp",
    time: "2 hours ago",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: CheckCircle2Icon,
    text: "Project completed: Website Redesign",
    time: "5 hours ago",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: CheckSquareIcon,
    text: "Task completed: Review proposals",
    time: "1 day ago",
    color: "text-info",
    bg: "bg-info/10",
  },
  {
    icon: CreditCardIcon,
    text: "Invoice paid: #INV-0042",
    time: "2 days ago",
    color: "text-warning",
    bg: "bg-warning/10",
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
              <div className="flex items-center gap-3 rounded-lg py-2.5 transition-colors duration-150 hover:bg-muted/30 -mx-2 px-2 cursor-pointer">
                <div className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${activity.bg}`}>
                  <activity.icon className={`size-4 ${activity.color}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{activity.text}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground/60">
                  {activity.time}
                </span>
              </div>
              {index < activities.length - 1 && (
                <div className="mx-2 border-b border-border/30" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export { ActivityCard }
