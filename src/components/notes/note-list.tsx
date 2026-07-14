"use client"

import { useCallback, useEffect, useState } from "react"
import {
  PlusIcon,
  SearchIcon,
  StickyNoteIcon,
  PinIcon,
  FilterIcon,
  XIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { NoteCard } from "@/components/notes/note-card"
import { NoteForm } from "@/components/notes/note-form"
import { getNotes, type NoteData } from "@/lib/notes/actions"

type TemplateFilter = "all" | "meeting" | "brainstorm" | "retrospective" | "research" | "blank"

const TEMPLATE_FILTERS: { value: TemplateFilter; label: string; color: string }[] = [
  { value: "all",           label: "All",       color: "bg-muted text-muted-foreground border-border" },
  { value: "meeting",       label: "Meeting",   color: "bg-blue-500/10 text-blue-600 border-blue-200 dark:border-blue-800 dark:text-blue-400" },
  { value: "brainstorm",    label: "Ideas",     color: "bg-amber-500/10 text-amber-600 border-amber-200 dark:border-amber-800 dark:text-amber-400" },
  { value: "retrospective", label: "Retro",     color: "bg-emerald-500/10 text-emerald-600 border-emerald-200 dark:border-emerald-800 dark:text-emerald-400" },
  { value: "research",      label: "Research",  color: "bg-violet-500/10 text-violet-600 border-violet-200 dark:border-violet-800 dark:text-violet-400" },
  { value: "blank",         label: "General",   color: "bg-muted/50 text-muted-foreground border-border" },
]

function NoteList({ projectId }: { projectId: string }) {
  const [notes, setNotes] = useState<NoteData[]>([])
  const [search, setSearch] = useState("")
  const [templateFilter, setTemplateFilter] = useState<TemplateFilter>("all")
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)

  const fetchNotes = useCallback(async (query?: string) => {
    const result = await getNotes(projectId, query || undefined)
    if (result.success) {
      return result.data as NoteData[]
    }
    return []
  }, [projectId])

  const refreshNotes = useCallback(async () => {
    const data = await fetchNotes(search || undefined)
    setNotes(data)
  }, [fetchNotes, search])

  useEffect(() => {
    let cancelled = false
    async function load() {
      setIsLoading(true)
      const data = await fetchNotes(search || undefined)
      if (!cancelled) {
        setNotes(data)
        setIsLoading(false)
      }
    }
    const timeout = setTimeout(load, 300)
    return () => {
      cancelled = true
      clearTimeout(timeout)
    }
  }, [search, fetchNotes])

  const filteredNotes = templateFilter === "all"
    ? notes
    : notes.filter((n) => (n.template ?? "blank") === templateFilter)

  const pinnedNotes = filteredNotes.filter((n) => n.isPinned)
  const unpinnedNotes = filteredNotes.filter((n) => !n.isPinned)

  return (
    <div className="space-y-4">
      {/* Search + Add */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/50" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="pl-9"
          />
        </div>
        <Button size="sm" onClick={() => setIsCreating(true)}>
          <PlusIcon className="size-4" />
          Add Note
        </Button>
      </div>

      {/* Template filter chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        <FilterIcon className="size-3 text-muted-foreground/40" />
        {TEMPLATE_FILTERS.map((f) => (
          <button
            key={f.value}
            aria-pressed={templateFilter === f.value}
            onClick={() => setTemplateFilter(f.value)}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              templateFilter === f.value
                ? f.value === "all"
                  ? "bg-foreground text-background border-foreground"
                  : f.color
                : "bg-transparent text-muted-foreground/60 border-border/50 hover:border-border hover:text-muted-foreground"
            }`}
          >
            {f.label}
            {templateFilter === f.value && f.value !== "all" && (
              <XIcon className="size-2.5" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-xl border border-border/30 border-l-[3px] border-l-border/20 bg-muted/30"
            />
          ))}
        </div>
      ) : filteredNotes.length === 0 ? (
        <EmptyState
          icon={StickyNoteIcon}
          title={search || templateFilter !== "all" ? "No notes found" : "No notes yet"}
          description={
            search || templateFilter !== "all"
              ? "Try a different search or filter"
              : "Create your first note to get started"
          }
          action={
            !search && templateFilter === "all" ? (
              <Button size="sm" onClick={() => setIsCreating(true)}>
                <PlusIcon className="size-4" />
                Add Note
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="space-y-5">
          {/* Pinned section */}
          {pinnedNotes.length > 0 && (
            <div>
              <h4 className="mb-2.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">
                <PinIcon className="size-3" />
                Pinned
              </h4>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {pinnedNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    projectId={projectId}
                    onRefresh={refreshNotes}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Other notes */}
          {unpinnedNotes.length > 0 && (
            <div>
              {pinnedNotes.length > 0 && (
                <h4 className="mb-2.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">
                  Notes
                </h4>
              )}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {unpinnedNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    projectId={projectId}
                    onRefresh={refreshNotes}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Create dialog */}
      <Dialog open={isCreating} onOpenChange={setIsCreating}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create Note</DialogTitle>
          </DialogHeader>
          <NoteForm
            projectId={projectId}
            onClose={() => setIsCreating(false)}
            onSaved={() => {
              setIsCreating(false)
              refreshNotes()
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export { NoteList }
