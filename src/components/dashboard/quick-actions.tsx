import Link from "next/link"
import {
  UsersIcon,
  LayoutDashboardIcon,
} from "lucide-react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const actions = [
  { label: "New Client", icon: UsersIcon, href: "/clients" },
  { label: "View Dashboard", icon: LayoutDashboardIcon, href: "/dashboard" },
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
              className="justify-start gap-2.5 transition-all duration-150"
              render={<Link href={action.href} />}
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
