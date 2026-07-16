"use client"

import { useState, useTransition } from "react"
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
import { ProjectTaskList } from "@/components/projects/project-task-list"
import { TaskStats } from "@/components/tasks/task-stats"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { NoteList } from "@/components/notes/note-list"
import { deleteProject, updateProject } from "@/lib/projects/actions"
import {
  PROJECT_STATUS_CONFIG,
  type ProjectStatus,
  type ProjectData,
} from "@/lib/validations/project"
import type { TaskData } from "@/lib/validations/task"

type ClientOption = { id: string; name: string }

const STATUS_BUTTON_STYLES: Record<ProjectStatus, string> = {
  ACTIVE: "border-emerald-500 text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950",
  COMPLETED: "border-blue-500 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950",
  ON_HOLD: "border-amber-500 text-amber-600 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-950",
  CANCELLED: "border-rose-500 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950",
}

const STATUS_BUTTON_ACTIVE_STYLES: Record<ProjectStatus, string> = {
  ACTIVE: "bg-emerald-500 text-white border-emerald-500",
  COMPLETED: "bg-blue-500 text-white border-blue-500",
  ON_HOLD: "bg-amber-500 text-white border-amber-500",
  CANCELLED: "bg-rose-500 text-white border-rose-500",
}

function ProjectDetail({
  project,
  clients,
  tasks,
}: {
  project: ProjectData
  clients: ClientOption[]
  tasks: TaskData[]
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [currentStatus, setCurrentStatus] = useState<ProjectStatus>(project.status)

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

  function handleEditSave() {
    setIsEditing(false)
    toast.success("Project updated")
  }

  async function handleStatusChange(status: ProjectStatus) {
    if (status === currentStatus) return

    const previousStatus = currentStatus
    setCurrentStatus(status)

    const formData = new FormData()
    formData.append("status", status)

    const result = await updateProject(project.id, { success: false, error: "" }, formData)

    if (!result.success) {
      setCurrentStatus(previousStatus)
      toast.error("Failed to update status", { description: result.error })
    } else {
      toast.success(`Status changed to ${PROJECT_STATUS_CONFIG[status].label}`)
      startTransition(() => router.refresh())
    }
  }

  const createdDate = new Date(project.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <div className="space-y-6">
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
              <ProjectStatusBadge status={currentStatus} />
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

      <Card variant="glass" size="sm">
        <CardContent className="py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium text-muted-foreground/70">Status:</span>
            {(Object.keys(PROJECT_STATUS_CONFIG) as ProjectStatus[]).map((status) => {
              const isActive = currentStatus === status
              return (
                <button
                  key={status}
                  type="button"
                  disabled={isPending || isActive}
                  onClick={() => handleStatusChange(status)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-150 disabled:cursor-default ${
                    isActive ? STATUS_BUTTON_ACTIVE_STYLES[status] : STATUS_BUTTON_STYLES[status]
                  }`}
                >
                  {PROJECT_STATUS_CONFIG[status].label}
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <TaskStats tasks={tasks} />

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

      <ProjectTaskList tasks={tasks} projectId={project.id} />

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
            onClose={handleEditSave}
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
