"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Loader2, BarChart3, AlertTriangle, Info, CheckCircle } from "lucide-react"
import { useAIStream } from "@/hooks/use-ai-stream"
import { getWorkspaceInsights, type WorkspaceInsights } from "@/lib/ai/actions/insights"

export function AIInsights() {
  const [insights, setInsights] = useState<WorkspaceInsights | null>(null)
  const [isLoadingContext, setIsLoadingContext] = useState(false)

  const { status, text, startStream } = useAIStream({
    workflow: "insights",
  })

  const handleAnalyze = useCallback(async () => {
    setIsLoadingContext(true)
    try {
      const data = await getWorkspaceInsights()
      if (!data) return

      setInsights(data)

      const context = [
        `Tasks: ${data.tasks.total} total (${data.tasks.todo} todo, ${data.tasks.inProgress} in progress, ${data.tasks.done} done)`,
        `Overdue: ${data.tasks.overdue}`,
        `High priority: ${data.tasks.highPriority}`,
        `Projects: ${data.projects.total} (${data.projects.active} active)`,
        `Clients: ${data.clients.total}`,
        `Notes: ${data.notes.total}`,
        `Knowledge: ${data.knowledge.total}`,
      ].join("\n")

      await startStream("Analyze my workspace and provide insights", {
        tasks: [],
        projects: [],
      })
    } finally {
      setIsLoadingContext(false)
    }
  }, [startStream])

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return <Info className="h-4 w-4 text-blue-500" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <BarChart3 className="h-4 w-4" />
          AI Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {status === "idle" && !insights && (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">
              Get AI-powered insights about your workspace
            </p>
            <Button
              onClick={handleAnalyze}
              size="sm"
              disabled={isLoadingContext}
            >
              {isLoadingContext ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <BarChart3 className="mr-2 h-4 w-4" />
              )}
              Analyze Workspace
            </Button>
          </div>
        )}

        {insights && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-md border p-2">
                <div className="font-medium">Tasks</div>
                <div className="text-muted-foreground">
                  {insights.tasks.todo} todo / {insights.tasks.inProgress} active /{" "}
                  {insights.tasks.done} done
                </div>
              </div>
              <div className="rounded-md border p-2">
                <div className="font-medium">Projects</div>
                <div className="text-muted-foreground">
                  {insights.projects.active} active / {insights.projects.total} total
                </div>
              </div>
              <div className="rounded-md border p-2">
                <div className="font-medium">Clients</div>
                <div className="text-muted-foreground">{insights.clients.total}</div>
              </div>
              <div className="rounded-md border p-2">
                <div className="font-medium">Notes</div>
                <div className="text-muted-foreground">{insights.notes.total}</div>
              </div>
            </div>

            {insights.insights.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-medium">Insights</div>
                {insights.insights.map((insight, i) => (
                  <div key={i} className="flex gap-2 rounded-md border p-2 text-xs">
                    {getInsightIcon(insight.type)}
                    <div>
                      <div className="font-medium">{insight.title}</div>
                      <div className="text-muted-foreground">
                        {insight.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {status === "streaming" && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating detailed analysis...
                </div>
                <div className="prose prose-sm max-w-none whitespace-pre-wrap text-sm">
                  {text}
                </div>
              </div>
            )}

            {status === "completed" && text && (
              <div className="space-y-2">
                <div className="text-xs font-medium">AI Analysis</div>
                <div className="prose prose-sm max-w-none whitespace-pre-wrap rounded-md border p-3 text-sm">
                  {text}
                </div>
              </div>
            )}

            <Button variant="outline" size="sm" onClick={handleAnalyze}>
              <BarChart3 className="mr-2 h-4 w-4" />
              Refresh
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
