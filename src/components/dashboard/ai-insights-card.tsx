import { SparklesIcon, ArrowRightIcon } from "lucide-react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardAction,
  CardContent,
} from "@/components/ui/card"

const insights = [
  "3 clients haven't been contacted in 30+ days",
  "Project budget alerts for 2 active projects",
  "Suggested: Schedule team review for Q3 goals",
]

function AiInsightsCard() {
  return (
    <Card className="border-0 bg-gradient-to-br from-surface-overlay to-[#1a1a1e] shadow-xl">
      <CardHeader>
        <CardTitle className="text-white">AI Insights</CardTitle>
        <CardAction>
          <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#8b5cf6] shadow-lg shadow-primary/25">
            <SparklesIcon className="h-4 w-4 text-white" />
          </div>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          {insights.map((insight) => (
            <div
              key={insight}
              className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 p-3 transition-all duration-200 hover:bg-white/10 hover:border-white/10"
            >
              <SparklesIcon className="mt-0.5 size-4 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="text-sm text-white/80">{insight}</p>
              </div>
              <ArrowRightIcon className="mt-0.5 size-4 shrink-0 text-white/30 transition-transform duration-200 group-hover/card:translate-x-0.5" />
            </div>
          ))}
        </div>
        <div className="mt-5">
          <button className="flex items-center gap-2 text-sm font-medium text-primary transition-colors duration-150 hover:text-primary/80">
            Open AI Studio
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      </CardContent>
    </Card>
  )
}

export { AiInsightsCard }
