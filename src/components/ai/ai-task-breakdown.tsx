"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, Sparkles, Check, Trash2 } from "lucide-react"
import { useAIStream } from "@/hooks/use-ai-stream"
import {
  saveTaskBreakdown,
  getContextForBreakdown,
  type AITaskBreakdownResult,
  type AITaskBreakdownItem,
} from "@/lib/ai/actions/task-breakdown"
import { TASK_PRIORITY_CONFIG } from "@/lib/validations/task"

interface AITaskBreakdownProps {
  projectId: string
  projectName: string
  onTasksSaved?: (count: number) => void
}

export function AITaskBreakdown({
  projectId,
  projectName,
  onTasksSaved,
}: AITaskBreakdownProps) {
  const [input, setInput] = useState("")
  const [breakdown, setBreakdown] = useState<AITaskBreakdownResult | null>(null)
  const [selectedTasks, setSelectedTasks] = useState<Set<number>>(new Set())
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { status, text, startStream, reset } = useAIStream({
    workflow: "task_breakdown",
    onComplete: (fullText) => {
      try {
        const parsed = parseBreakdownOutput(fullText)
        setBreakdown(parsed)
        setSelectedTasks(new Set(parsed.milestones.flatMap((m, mi) =>
          m.tasks.map((_, ti) => mi * 100 + ti)
        )))
      } catch {
        setBreakdown(null)
      }
    },
  })

  const handleGenerate = useCallback(async () => {
    if (!input.trim()) return
    setError(null)

    const context = await getContextForBreakdown(projectId)
    if (context) {
      await startStream(input, {
        project: {
          id: projectId,
          name: context.project.name,
          description: context.project.description,
          status: "ACTIVE",
        },
        tasks: context.existingTasks.map((t) => ({
          id: "",
          title: t.title,
          status: t.status,
          priority: t.priority,
        })),
      })
    } else {
      setError("Could not load project context. Please try again.")
      await startStream(input)
    }
  }, [input, projectId, startStream])

  const handleToggleTask = (milestoneIndex: number, taskIndex: number) => {
    const key = milestoneIndex * 100 + taskIndex
    setSelectedTasks((prev) => {
      const next = new Set(prev)
      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }
      return next
    })
  }

  const handleSaveSelected = async () => {
    if (!breakdown) return

    setIsSaving(true)
    try {
      const selectedBreakdown: AITaskBreakdownResult = {
        milestones: breakdown.milestones.map((m, mi) => ({
          ...m,
          tasks: m.tasks.filter((_, ti) => selectedTasks.has(mi * 100 + ti)),
        })).filter((m) => m.tasks.length > 0),
      }

      const result = await saveTaskBreakdown(projectId, selectedBreakdown)
      if (result.success) {
        onTasksSaved?.(result.data.taskCount)
        setBreakdown(null)
        setInput("")
        reset()
      }
    } finally {
      setIsSaving(false)
    }
  }

  const handleRegenerate = () => {
    setBreakdown(null)
    reset()
    handleGenerate()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <Sparkles className="h-4 w-4" />
          AI Task Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {!breakdown && (
          <>
            <Textarea
              placeholder={`Describe what needs to be done for "${projectName}"...`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={3}
            />
            <Button
              onClick={handleGenerate}
              disabled={!input.trim() || status === "streaming"}
              size="sm"
            >
              {status === "streaming" ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Generate Tasks
            </Button>
          </>
        )}

        {status === "streaming" && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating task breakdown...
            </div>
            <div className="prose prose-sm max-w-none whitespace-pre-wrap text-sm">
              {text}
            </div>
          </div>
        )}

        {breakdown && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                {breakdown.milestones.reduce((acc, m) => acc + m.tasks.length, 0)} tasks generated
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleRegenerate}>
                  Regenerate
                </Button>
                <Button
                  size="sm"
                  onClick={handleSaveSelected}
                  disabled={selectedTasks.size === 0 || isSaving}
                >
                  {isSaving ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Check className="mr-2 h-4 w-4" />
                  )}
                  Save Selected ({selectedTasks.size})
                </Button>
              </div>
            </div>

            {breakdown.milestones.map((milestone, mi) => (
              <div key={mi} className="space-y-2">
                <h4 className="text-sm font-semibold">{milestone.name}</h4>
                <div className="space-y-2">
                  {milestone.tasks.map((task, ti) => {
                    const key = mi * 100 + ti
                    const isSelected = selectedTasks.has(key)
                    const priorityConfig = TASK_PRIORITY_CONFIG[task.priority]

                    return (
                      <div
                        key={ti}
                        className={`flex items-start gap-3 rounded-md border p-3 ${
                          isSelected ? "border-primary bg-primary/5" : "border-border"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleTask(mi, ti)}
                          className="mt-1"
                        />
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{task.title}</span>
                            <Badge variant="outline" className={`text-[10px] ${priorityConfig.textClass}`}>
                              {priorityConfig.label}
                            </Badge>
                            {task.estimatedEffort && (
                              <Badge variant="secondary" className="text-[10px]">
                                {task.estimatedEffort}
                              </Badge>
                            )}
                          </div>
                          {task.description && (
                            <p className="text-xs text-muted-foreground">{task.description}</p>
                          )}
                          {task.reasoning && (
                            <p className="text-xs text-muted-foreground italic">
                              Why: {task.reasoning}
                            </p>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => handleToggleTask(mi, ti)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function parseBreakdownOutput(text: string): AITaskBreakdownResult {
  const lines = text.split("\n")
  const milestones: AITaskBreakdownResult["milestones"] = []
  let currentMilestone: AITaskBreakdownResult["milestones"][0] | null = null

  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed) continue

    if (trimmed.match(/^#{1,3}\s+Milestone/i) || trimmed.match(/^Milestone\s+\d/i)) {
      if (currentMilestone) {
        milestones.push(currentMilestone)
      }
      currentMilestone = {
        name: trimmed.replace(/^#{1,3}\s+/, ""),
        tasks: [],
      }
    } else if (trimmed.match(/^[-*]\s+/) || trimmed.match(/^\d+\.\s+/)) {
      const taskLine = trimmed.replace(/^[-*]\s+/, "").replace(/^\d+\.\s+/, "")
      const parts = taskLine.split(":")
      const title = (parts[0] || taskLine).trim()

      let priority: AITaskBreakdownItem["priority"] = "MEDIUM"
      const upperTitle = title.toUpperCase()
      if (upperTitle.includes("URGENT")) priority = "URGENT"
      else if (upperTitle.includes("HIGH")) priority = "HIGH"
      else if (upperTitle.includes("LOW")) priority = "LOW"

      const task: AITaskBreakdownItem = {
        title: title.replace(/\(.*?\)/g, "").trim(),
        priority,
        description: parts.slice(1).join(":").trim() || undefined,
      }

      if (currentMilestone) {
        currentMilestone.tasks.push(task)
      } else {
        currentMilestone = { name: "Tasks", tasks: [task] }
      }
    }
  }

  if (currentMilestone) {
    milestones.push(currentMilestone)
  }

  if (milestones.length === 0 && text.trim()) {
    milestones.push({
      name: "Generated Tasks",
      tasks: text.split("\n").filter((l) => l.trim()).map((line) => ({
        title: line.replace(/^[-*]\s+/, "").replace(/^\d+\.\s+/, "").trim(),
        priority: "MEDIUM" as const,
      })),
    })
  }

  return { milestones }
}
