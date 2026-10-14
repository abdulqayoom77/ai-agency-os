"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Loader2, PenLine, Copy, Check, Save, RotateCcw } from "lucide-react"
import { useAIStream } from "@/hooks/use-ai-stream"
import {
  getContextForDrafting,
  saveDraft,
  type DraftTarget,
  type DraftType,
} from "@/lib/ai/actions/drafting"

interface AIDraftingProps {
  target: DraftTarget
  targetId: string
  targetName: string
  onSaved?: () => void
}

const DRAFT_TYPES: Record<DraftType, string> = {
  email: "Email",
  proposal: "Proposal",
  social_post: "Social Media Post",
  meeting_notes: "Meeting Notes",
  report: "Report",
  custom: "Custom",
}

export function AIDrafting({
  target,
  targetId,
  targetName,
  onSaved,
}: AIDraftingProps) {
  const [draftType, setDraftType] = useState<DraftType>("email")
  const [customRequest, setCustomRequest] = useState("")
  const [title, setTitle] = useState("")
  const [isCopied, setIsCopied] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [editText, setEditText] = useState("")
  const [isEditing, setIsEditing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { status, text, startStream, reset } = useAIStream({
    workflow: "drafting",
    onComplete: (fullText) => {
      setEditText(fullText)
    },
  })

  const getDraftPrompt = useCallback(() => {
    if (draftType === "custom") {
      return customRequest
    }
    return `Draft a ${DRAFT_TYPES[draftType].toLowerCase()} for this project`
  }, [draftType, customRequest])

  const handleDraft = useCallback(async () => {
    setError(null)
    const context = await getContextForDrafting(target, targetId)
    if (!context) {
      setError("Could not load project context. Make sure you have a valid project selected.")
      return
    }

    const prompt = getDraftPrompt()
    if (!prompt) {
      setError("Please select a draft type or enter a custom request.")
      return
    }

    await startStream(prompt, {
      project: {
        id: targetId,
        name: context.title,
        status: "ACTIVE",
      },
      tasks: context.tasks?.map((t) => ({
        id: "",
        title: t.title,
        status: t.status,
        priority: t.priority,
      })),
    })
  }, [target, targetId, startStream, getDraftPrompt])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(editText || text)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const result = await saveDraft(
        target,
        targetId,
        editText || text,
        title || `${DRAFT_TYPES[draftType]} - ${targetName}`
      )
      if (result.success) {
        onSaved?.()
        reset()
        setEditText("")
        setTitle("")
      }
    } finally {
      setIsSaving(false)
    }
  }

  const handleRegenerate = () => {
    reset()
    setEditText("")
    handleDraft()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <PenLine className="h-4 w-4" />
          AI Drafting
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
            <div className="space-y-2">
              <Label className="text-xs">Draft Type</Label>
              <Select
                value={draftType}
                onValueChange={(v) => setDraftType(v as DraftType)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(DRAFT_TYPES).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {draftType === "custom" && (
              <div className="space-y-2">
                <Label className="text-xs">Custom Request</Label>
                <Textarea
                  placeholder="Describe what you want to draft..."
                  value={customRequest}
                  onChange={(e) => setCustomRequest(e.target.value)}
                  rows={3}
                />
              </div>
            )}

            <Button
              onClick={handleDraft}
              size="sm"
              disabled={draftType === "custom" && !customRequest}
            >
              <PenLine className="mr-2 h-4 w-4" />
              Generate Draft
            </Button>
          </div>
        )}

        {status === "streaming" && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Drafting content...
            </div>
            <div className="prose prose-sm max-w-none whitespace-pre-wrap text-sm">
              {text}
            </div>
          </div>
        )}

        {(status === "completed" || status === "error") && (text || editText) && (
          <div className="space-y-3">
            <div className="space-y-2">
              <Label className="text-xs">Title</Label>
              <Input
                placeholder={`e.g., ${DRAFT_TYPES[draftType]} - ${targetName}`}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Draft</span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleRegenerate}>
                  <RotateCcw className="mr-2 h-4 w-4" />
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
                  Save
                </Button>
              </div>
            </div>

            {isEditing ? (
              <Textarea
                value={editText || text}
                onChange={(e) => setEditText(e.target.value)}
                rows={12}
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
