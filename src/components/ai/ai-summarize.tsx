"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, FileText, Copy, Check, Save } from "lucide-react"
import { useAIStream } from "@/hooks/use-ai-stream"
import {
  getContextForSummarization,
  saveSummary,
  type SummarizeTarget,
} from "@/lib/ai/actions/summarization"

interface AISummarizeProps {
  target: SummarizeTarget
  targetId: string
  targetName: string
  onSaved?: () => void
}

export function AISummarize({
  target,
  targetId,
  targetName,
  onSaved,
}: AISummarizeProps) {
  const [isCopied, setIsCopied] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [editText, setEditText] = useState("")
  const [isEditing, setIsEditing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { status, text, startStream, reset } = useAIStream({
    workflow: "summarization",
    onComplete: (fullText) => {
      setEditText(fullText)
    },
  })

  const handleSummarize = useCallback(async () => {
    setError(null)
    const context = await getContextForSummarization(target, targetId)
    if (!context) {
      setError("Could not load content to summarize. Please try again.")
      return
    }

    const input = target === "note"
      ? `Summarize this note: ${context.content || context.title}`
      : `Summarize this project including all tasks and notes`

    await startStream(input, {
      project: {
        id: targetId,
        name: context.title,
        status: "ACTIVE",
      },
      tasks: context.tasks?.map((t) => ({
        id: "",
        title: t.title,
        status: t.status,
        priority: "MEDIUM",
      })),
      notes: context.notes?.map((n) => ({
        id: "",
        title: n.title,
        content: n.content,
        createdAt: n.createdAt,
      })),
    })
  }, [target, targetId, startStream])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(editText || text)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const result = await saveSummary(target, targetId, editText || text)
      if (result.success) {
        onSaved?.()
        reset()
        setEditText("")
      }
    } finally {
      setIsSaving(false)
    }
  }

  const handleRegenerate = () => {
    reset()
    setEditText("")
    handleSummarize()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <FileText className="h-4 w-4" />
          AI Summarize
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {status === "idle" && !text && (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">
              Summarize &quot;{targetName}&quot; with AI
            </p>
            <Button onClick={handleSummarize} size="sm">
              <FileText className="mr-2 h-4 w-4" />
              Generate Summary
            </Button>
          </div>
        )}

        {status === "streaming" && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating summary...
            </div>
            <div className="prose prose-sm max-w-none whitespace-pre-wrap text-sm">
              {text}
            </div>
          </div>
        )}

        {(status === "completed" || status === "error") && (text || editText) && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Summary</span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleRegenerate}>
                  Regenerate
                </Button>
                <Button variant="outline" size="sm" onClick={handleCopy}>
                  {isCopied ? (
                    <Check className="mr-2 h-4 w-4" />
                  ) : (
                    <Copy className="mr-2 h-4 w-4" />
                  )}
                  {isCopied ? "Copied" : "Copy"}
                </Button>
                <Button
                  size="sm"
                  onClick={() => setIsEditing(!isEditing)}
                  variant={isEditing ? "default" : "outline"}
                >
                  Edit
                </Button>
                <Button size="sm" onClick={handleSave} disabled={isSaving}>
                  {isSaving ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="mr-2 h-4 w-4" />
                  )}
                  Save as Note
                </Button>
              </div>
            </div>

            {isEditing ? (
              <Textarea
                value={editText || text}
                onChange={(e) => setEditText(e.target.value)}
                rows={8}
                className="font-mono text-sm"
              />
            ) : (
              <div className="prose prose-sm max-w-none whitespace-pre-wrap rounded-md border p-3 text-sm">
                {editText || text}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
