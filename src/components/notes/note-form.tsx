"use client"

import { useState } from "react"
import { toast } from "sonner"
import { EyeIcon, EditIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MarkdownPreview } from "@/components/notes/markdown-preview"
import { createNote, updateNote } from "@/lib/notes/actions"
import {
  NOTE_TEMPLATES,
  type NoteTemplateKey,
} from "@/lib/validations/note"

const MAX_CONTENT_LENGTH = 50000

function NoteForm({
  note,
  projectId,
  onClose,
  onSaved,
}: {
  note?: { id: string; title: string; content: string | null; isPinned: boolean }
  projectId: string
  onClose: () => void
  onSaved: () => void
}) {
  const [title, setTitle] = useState(note?.title ?? "")
  const [content, setContent] = useState(note?.content ?? "")
  const [template, setTemplate] = useState<NoteTemplateKey>("blank")
  const [isPreview, setIsPreview] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const isEditing = !!note

  function handleTemplateChange(value: unknown) {
    const templateKey = String(value) as NoteTemplateKey
    setTemplate(templateKey)
    if (!isEditing && templateKey !== "blank") {
      setContent(NOTE_TEMPLATES[templateKey] ?? "")
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSaving(true)

    if (isEditing) {
      const result = await updateNote(note.id, { title, content })
      if (result.success) {
        toast.success("Note updated")
        onSaved()
      } else {
        toast.error(result.error)
      }
    } else {
      const result = await createNote({
        title,
        content: content || undefined,
        projectId,
        template: template !== "blank" ? template : undefined,
      })
      if (result.success) {
        toast.success("Note created")
        onSaved()
      } else {
        toast.error(result.error)
      }
    }

    setIsSaving(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="note-title">Title</Label>
        <Input
          id="note-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title"
          required
          minLength={2}
          maxLength={200}
        />
      </div>

      {!isEditing && (
        <div className="space-y-2">
          <Label>Template</Label>
          <Select value={template} onValueChange={handleTemplateChange}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a template" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="blank">Blank</SelectItem>
              <SelectItem value="meeting">Meeting Notes</SelectItem>
              <SelectItem value="brainstorm">Brainstorm</SelectItem>
              <SelectItem value="retrospective">Retrospective</SelectItem>
              <SelectItem value="research">Research</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="note-content">Content</Label>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground/50 tabular-nums">
              {content.length.toLocaleString()} / {MAX_CONTENT_LENGTH.toLocaleString()}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsPreview(!isPreview)}
              className="h-7 gap-1.5 text-xs"
            >
              {isPreview ? (
                <>
                  <EditIcon className="size-3" />
                  Edit
                </>
              ) : (
                <>
                  <EyeIcon className="size-3" />
                  Preview
                </>
              )}
            </Button>
          </div>
        </div>
        {isPreview ? (
          <MarkdownPreview content={content || "*No content yet...*"} />
        ) : (
          <Textarea
            id="note-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note in markdown..."
            className="min-h-[300px] font-mono text-sm"
            maxLength={MAX_CONTENT_LENGTH}
          />
        )}
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSaving || !title.trim()}>
          {isSaving ? "Saving..." : isEditing ? "Update" : "Create"}
        </Button>
      </div>
    </form>
  )
}

export { NoteForm }
