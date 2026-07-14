"use client"

import { useState } from "react"
import { FolderPlusIcon, UserPlusIcon, ListChecksIcon, StickyNoteIcon, PlusIcon } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ProjectForm } from "@/components/projects/project-form"
import { ClientForm } from "@/components/clients/client-form"
import { TaskForm } from "@/components/tasks/task-form"
import { QuickNoteForm } from "@/components/notes/quick-note-form"

const actions = [
  { label: "New Project", key: "project" as const, icon: FolderPlusIcon },
  { label: "New Client", key: "client" as const, icon: UserPlusIcon },
  { label: "New Task", key: "task" as const, icon: ListChecksIcon },
  { label: "New Note", key: "note" as const, icon: StickyNoteIcon },
] as const

type ActionKey = (typeof actions)[number]["key"]

function QuickActions({
  projects = [],
  clients = [],
}: {
  projects?: { id: string; name: string }[]
  clients?: { id: string; name: string }[]
}) {
  const [open, setOpen] = useState<ActionKey | null>(null)

  return (
    <div className="space-y-0.5 px-1.5 py-1 group-data-[collapsible=icon]:hidden">
      {actions.map((action) => (
        <button
          key={action.key}
          onClick={() => setOpen(action.key)}
          className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-xs text-muted-foreground/70 transition-colors duration-150 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
        >
          <action.icon className="size-3 shrink-0" />
          <span>{action.label}</span>
          <PlusIcon className="ml-auto size-3 shrink-0 opacity-50" />
        </button>
      ))}

      <Dialog
        open={open === "project"}
        onOpenChange={(v) => setOpen(v ? "project" : null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Project</DialogTitle>
          </DialogHeader>
          <ProjectForm clients={clients} onClose={() => setOpen(null)} />
        </DialogContent>
      </Dialog>

      <Dialog
        open={open === "client"}
        onOpenChange={(v) => setOpen(v ? "client" : null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Client</DialogTitle>
          </DialogHeader>
          <ClientForm onClose={() => setOpen(null)} />
        </DialogContent>
      </Dialog>

      <Dialog
        open={open === "task"}
        onOpenChange={(v) => setOpen(v ? "task" : null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Task</DialogTitle>
          </DialogHeader>
          <TaskForm projects={projects} onClose={() => setOpen(null)} />
        </DialogContent>
      </Dialog>

      <Dialog
        open={open === "note"}
        onOpenChange={(v) => setOpen(v ? "note" : null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>New Note</DialogTitle>
          </DialogHeader>
          <QuickNoteForm projects={projects} onClose={() => setOpen(null)} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export { QuickActions }
