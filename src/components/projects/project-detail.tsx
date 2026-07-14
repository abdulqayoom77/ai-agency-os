"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import {
  PencilIcon,
  TrashIcon,
  CalendarIcon,
  FolderKanbanIcon,
  UserIcon,
  FileTextIcon,
  ChevronRightIcon,
  StickyNoteIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ClientAvatar } from "@/components/clients/client-avatar"
import { ProjectStatusBadge } from "@/components/projects/project-status-badge"
import { ProjectForm } from "@/components/projects/project-form"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { NoteList } from "@/components/notes/note-list"
import { deleteProject } from "@/lib/projects/actions"
import type { ProjectData } from "@/lib/validations/project"

type ClientOption = { id: string; name: string }

function ProjectDetail({
  project,
  clients,
}: {
  project: ProjectData
  clients: ClientOption[]
}) {
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleDelete() {
    setIsDeleting(true)
    const result = await deleteProject(project.id)
    setIsDeleting(false)

    if (result.success) {
      toast.success("Project deleted")
      router.push("/projects")
    } else {
      toast.error(result.error)
    }
  }

  const createdDate = new Date(project.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <button
          onClick={() => router.push("/projects")}
          className="transition-colors hover:text-foreground"
        >
          Projects
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{project.name}</span>
      </nav>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-4">
          {project.client ? (
            <ClientAvatar name={project.client.name} size="md" />
          ) : (
            <div className="flex size-12 items-center justify-center rounded-full bg-muted/50">
              <FolderKanbanIcon className="size-5 text-muted-foreground/80" />
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight text-foreground">
                {project.name}
              </h1>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <ProjectStatusBadge status={project.status} />
              {project.client && (
                <span className="text-sm text-muted-foreground/80">
                  {project.client.name}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(true)}
          >
            <PencilIcon className="size-4" />
            Edit
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => setShowDeleteConfirm(true)}
            disabled={isDeleting}
          >
            <TrashIcon className="size-4" />
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="sm:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileTextIcon className="size-4 text-muted-foreground/80" />
              Description
            </CardTitle>
          </CardHeader>
          <CardContent>
            {project.description ? (
              <p className="text-sm leading-relaxed text-foreground/80 whitespace-pre-wrap">
                {project.description}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground/60 italic">No description added</p>
            )}
          </CardContent>
        </Card>

        <Card variant="glass" size="sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserIcon className="size-4 text-muted-foreground/80" />
              Client
            </CardTitle>
          </CardHeader>
          <CardContent>
            {project.client ? (
              <div className="flex items-center gap-3">
                <ClientAvatar name={project.client.name} size="sm" />
                <div>
                  <p className="text-sm font-medium text-foreground">{project.client.name}</p>
                  <p className="text-xs text-muted-foreground/70">Assigned client</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground/60 italic">No client assigned</p>
            )}
          </CardContent>
        </Card>

        <Card variant="glass" size="sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="size-4 text-muted-foreground/80" />
              Timeline
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground/70">Created</p>
              <p className="mt-0.5 text-sm text-foreground">{createdDate}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground/70">Project ID</p>
              <p className="mt-0.5 text-sm font-mono text-foreground">{project.id.slice(0, 8)}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notes Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <StickyNoteIcon className="size-4 text-muted-foreground/80" />
            Notes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <NoteList projectId={project.id} />
        </CardContent>
      </Card>

      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Project</DialogTitle>
          </DialogHeader>
          <ProjectForm
            project={project}
            clients={clients}
            onClose={() => setIsEditing(false)}
          />
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        onConfirm={handleDelete}
        title="Delete project"
        description={`Are you sure you want to delete ${project.name}? This action cannot be undone.`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
      />
    </div>
  )
}

export { ProjectDetail }
