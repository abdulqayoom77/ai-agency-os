"use client"

import { useState } from "react"
import { toast } from "sonner"
import {
  PinIcon,
  PencilIcon,
  TrashIcon,
  MoreHorizontalIcon,
  FileTextIcon,
  SparklesIcon,
  EyeIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { NoteForm } from "@/components/notes/note-form"
import { MarkdownPreview } from "@/components/notes/markdown-preview"
import { deleteNote, togglePin } from "@/lib/notes/actions"
import type { NoteData } from "@/lib/notes/actions"

const TEMPLATE_STYLES: Record<string, { border: string; badge: string; dot: string; label: string }> = {
  meeting:       { border: "border-l-blue-500",    badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400",    dot: "text-blue-500",    label: "Meeting" },
  brainstorm:    { border: "border-l-amber-500",   badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400",  dot: "text-amber-500",   label: "Ideas" },
  retrospective: { border: "border-l-emerald-500", badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", dot: "text-emerald-500", label: "Retro" },
  research:      { border: "border-l-violet-500",  badge: "bg-violet-500/10 text-violet-600 dark:text-violet-400", dot: "text-violet-500",  label: "Research" },
  blank:         { border: "border-l-muted-foreground/30", badge: "", dot: "text-muted-foreground/40", label: "" },
}

function getTemplateStyle(template: string | null) {
  return TEMPLATE_STYLES[template ?? "blank"] ?? TEMPLATE_STYLES.blank
}

function NoteViewDialog({
  note,
  open,
  onOpenChange,
}: {
  note: NoteData
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const style = getTemplateStyle(note.template)

  const createdDate = new Date(note.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[85vh] overflow-y-auto rounded-2xl sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-start gap-3">
            <div className={`mt-1 h-8 w-1 shrink-0 rounded-full ${style.border.replace("border-l-", "bg-")}`} />
            <div className="flex-1">
              <DialogTitle className="text-lg">{note.title}</DialogTitle>
              <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground/60">
                {note.template && note.template !== "blank" && (
                  <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium ${style.badge}`}>
                    <SparklesIcon className="size-2.5" />
                    {style.label}
                  </span>
                )}
                <span>{createdDate}</span>
              </div>
            </div>
          </div>
        </DialogHeader>
        <div className="mt-2 rounded-lg border border-border/50 bg-background p-4 text-sm leading-relaxed">
          {note.content ? (
            <MarkdownPreview content={note.content} />
          ) : (
            <p className="text-muted-foreground/50 italic">No content</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

function NoteCard({
  note,
  projectId,
  onRefresh,
}: {
  note: NoteData
  projectId: string
  onRefresh: () => void
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [isViewing, setIsViewing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isTogglingPin, setIsTogglingPin] = useState(false)
  const [optimisticPinned, setOptimisticPinned] = useState(note.isPinned)

  const style = getTemplateStyle(note.template)

  async function handleDelete() {
    setIsDeleting(true)
    const result = await deleteNote(note.id)
    setIsDeleting(false)

    if (result.success) {
      toast.success("Note deleted")
      onRefresh()
    } else {
      toast.error(result.error)
    }
  }

  async function handleTogglePin() {
    if (isTogglingPin) return
    setIsTogglingPin(true)

    const previousPinned = optimisticPinned
    setOptimisticPinned(!previousPinned)

    const result = await togglePin(note.id)
    setIsTogglingPin(false)

    if (result.success) {
      toast.success(result.data.isPinned ? "Note pinned" : "Note unpinned")
    } else {
      setOptimisticPinned(previousPinned)
      toast.error(result.error)
    }
  }

  const createdDate = new Date(note.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })

  const snippet = note.content
    ? note.content
        .replace(/#{1,6}\s?/g, "")
        .replace(/[*_~`>-]/g, "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/\n+/g, " ")
        .trim()
        .slice(0, 100)
    : ""

  function handleCardKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      setIsViewing(true)
    }
  }

  return (
    <>
      <div
        className={`group relative rounded-xl border border-border/50 border-l-[3px] bg-card p-3.5 transition-all duration-200 hover:shadow-md hover:ring-1 hover:ring-border/30 shadow-sm shadow-black/20 dark:shadow-black/40 dark:ring-1 dark:ring-white/[0.06] dark:hover:ring-white/12 ${style.border}`}
      >
        {/* Pin indicator */}
        {optimisticPinned && (
          <div className="absolute top-2 right-2 z-10">
            <PinIcon className={`size-3.5 fill-current ${style.dot}`} />
          </div>
        )}

        {/* Title — clickable to view */}
        <div className="flex items-start justify-between gap-2 pr-5">
          <h4
            role="button"
            tabIndex={0}
            className="line-clamp-2 cursor-pointer text-[13px] font-semibold leading-snug tracking-tight text-foreground hover:text-primary transition-colors"
            onClick={() => setIsViewing(true)}
            onKeyDown={handleCardKeyDown}
          >
            {note.title}
          </h4>
        </div>

        {/* Snippet */}
        {snippet && (
          <div
            role="button"
            tabIndex={0}
            className="mt-1.5 line-clamp-2 cursor-pointer text-xs leading-relaxed text-muted-foreground/60 hover:text-muted-foreground/80 transition-colors"
            onClick={() => setIsViewing(true)}
            onKeyDown={handleCardKeyDown}
          >
            {snippet}
          </div>
        )}

        {/* Footer */}
        <div className="mt-2.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {note.template && note.template !== "blank" && (
              <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium ${style.badge}`}>
                <SparklesIcon className="size-2.5" />
                {style.label}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground/40">
              <FileTextIcon className="size-2.5" />
              {createdDate}
            </span>

            {/* View button */}
            <Button
              variant="ghost"
              size="sm"
              className="size-5 shrink-0 rounded-md p-0 opacity-0 group-hover:opacity-100"
              onClick={(e) => { e.stopPropagation(); setIsViewing(true) }}
            >
              <EyeIcon className="size-3" />
            </Button>

            {/* Edit button */}
            <Button
              variant="ghost"
              size="sm"
              className="size-5 shrink-0 rounded-md p-0 opacity-0 group-hover:opacity-100"
              onClick={(e) => { e.stopPropagation(); setIsEditing(true) }}
            >
              <PencilIcon className="size-3" />
            </Button>

            {/* Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="size-5 shrink-0 rounded-md p-0 opacity-0 group-hover:opacity-100"
                    onClick={(e: React.MouseEvent) => e.stopPropagation()}
                  />
                }
              >
                <MoreHorizontalIcon className="size-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleTogglePin()} disabled={isTogglingPin}>
                  <PinIcon className="size-4" />
                  {optimisticPinned ? "Unpin" : "Pin"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsEditing(true)}>
                  <PencilIcon className="size-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setShowDeleteConfirm(true)}
                  className="text-destructive"
                >
                  <TrashIcon className="size-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* View dialog */}
      <NoteViewDialog note={note} open={isViewing} onOpenChange={setIsViewing} />

      {/* Edit dialog */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Note</DialogTitle>
          </DialogHeader>
          <NoteForm
            note={note}
            projectId={projectId}
            onClose={() => setIsEditing(false)}
            onSaved={() => {
              setIsEditing(false)
              onRefresh()
            }}
          />
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        onConfirm={handleDelete}
        title="Delete note"
        description={`Are you sure you want to delete "${note.title}"? This action cannot be undone.`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
      />
    </>
  )
}

export { NoteCard }
