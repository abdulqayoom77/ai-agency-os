import { SparklesIcon } from "lucide-react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardAction,
  CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const insights = [
  "3 clients haven't been contacted in 30+ days",
  "Project budget alerts for 2 active projects",
  "Suggested: Schedule team review for Q3 goals",
]

function AiInsightsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Insights</CardTitle>
        <CardAction>
          <SparklesIcon className="size-4 text-muted-foreground" />
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          {insights.map((insight) => (
            <div key={insight} className="flex items-start gap-3">
              <SparklesIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="text-sm">{insight}</p>
              </div>
              <Button variant="link" size="sm" className="h-auto shrink-0 p-0" disabled>
                View
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export { AiInsightsCard }
