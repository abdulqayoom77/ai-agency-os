"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TagInput } from "@/components/knowledge-base/tag-input"
import { AttachmentUpload, type Attachment } from "@/components/knowledge-base/attachment-upload"
import { MarkdownPreview } from "@/components/notes/markdown-preview"
import { KNOWLEDGE_BASE_CATEGORIES, type KnowledgeBaseCategory } from "@/lib/validations/knowledge-base"
import {
  createKnowledgeBaseItem,
  updateKnowledgeBaseItem,
  type KnowledgeBaseData,
} from "@/lib/knowledge-base/actions"

function KnowledgeBaseForm({
  item,
  onSuccess,
}: {
  item?: KnowledgeBaseData
  onSuccess: () => void
}) {
  const [title, setTitle] = useState(item?.title ?? "")
  const [content, setContent] = useState(item?.content ?? "")
  const [category, setCategory] = useState<KnowledgeBaseCategory>((item?.category ?? "General") as KnowledgeBaseCategory)
  const [tags, setTags] = useState<string[]>(item?.tags ?? [])
  const [attachments, setAttachments] = useState<Attachment[]>(item?.attachments ?? [])
  const [showPreview, setShowPreview] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const isEditing = !!item

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSaving(true)

    const input = {
      title,
      content: content || undefined,
      category,
      tags: tags.length > 0 ? tags : undefined,
      attachments: attachments.length > 0 ? attachments : undefined,
    }

    const result = isEditing
      ? await updateKnowledgeBaseItem(item.id, input)
      : await createKnowledgeBaseItem(input)

    setIsSaving(false)

    if (result.success) {
      toast.success(isEditing ? "Article updated" : "Article created")
      onSuccess()
    } else {
      toast.error(result.error)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="kb-title">Title</Label>
        <Input
          id="kb-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Article title"
          required
          maxLength={200}
        />
      </div>

      <div className="space-y-2">
        <Label>Category</Label>
        <Select value={category} onValueChange={(v) => setCategory(v as KnowledgeBaseCategory)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {KNOWLEDGE_BASE_CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Tags</Label>
        <TagInput tags={tags} onChange={setTags} />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Content (Markdown)</Label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowPreview(!showPreview)}
            className="h-7 text-xs"
          >
            {showPreview ? "Edit" : "Preview"}
          </Button>
        </div>
        {showPreview ? (
          <div className="min-h-[200px] rounded-lg border border-border/50 bg-muted/30 p-4">
            <MarkdownPreview content={content} />
          </div>
        ) : (
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your article in markdown..."
            className="min-h-[200px] w-full rounded-lg border border-border/50 bg-muted/30 p-4 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-ring resize-y"
            maxLength={100000}
          />
        )}
      </div>

      <div className="space-y-2">
        <Label>Images</Label>
        <AttachmentUpload attachments={attachments} onChange={setAttachments} />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="submit" disabled={isSaving || !title.trim()}>
          {isSaving ? "Saving..." : isEditing ? "Update" : "Create"}
        </Button>
      </div>
    </form>
  )
}

export { KnowledgeBaseForm }
