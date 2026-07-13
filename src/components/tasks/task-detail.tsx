"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import {
  PencilIcon,
  TrashIcon,
  CalendarIcon,
  FolderKanbanIcon,
  FileTextIcon,
  ListTodoIcon,
  ChevronRightIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { TaskPriorityBadge } from "@/components/tasks/task-priority-badge"
import { TaskStatusDot } from "@/components/tasks/task-status-dot"
import { TaskForm } from "@/components/tasks/task-form"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { deleteTask } from "@/lib/tasks/actions"
import type { TaskData } from "@/lib/validations/task"

type ProjectOption = { id: string; name: string }

function TaskDetail({
  task,
  projects,
}: {
  task: TaskData
  projects: ProjectOption[]
}) {
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleDelete() {
    setIsDeleting(true)
    const result = await deleteTask(task.id)
    setIsDeleting(false)

    if (result.success) {
      toast.success("Task deleted")
      router.push("/tasks")
    } else {
      toast.error(result.error)
    }
  }

  const dueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null

  const createdDate = new Date(task.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <button
          onClick={() => router.push("/tasks")}
          className="transition-colors hover:text-foreground"
        >
          Tasks
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{task.title}</span>
      </nav>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-full bg-muted/50">
            <ListTodoIcon className="size-5 text-muted-foreground/80" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              {task.title}
            </h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <TaskPriorityBadge priority={task.priority} />
              <TaskStatusDot status={task.status} />
              {task.project && (
                <span className="text-sm text-muted-foreground/80">
                  {task.project.name}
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
            {task.description ? (
              <p className="text-sm leading-relaxed text-foreground/80 whitespace-pre-wrap">
                {task.description}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground/60 italic">No description added</p>
            )}
          </CardContent>
        </Card>

        <Card variant="glass" size="sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderKanbanIcon className="size-4 text-muted-foreground/80" />
              Project
            </CardTitle>
          </CardHeader>
          <CardContent>
            {task.project ? (
              <div>
                <p className="text-sm font-medium text-foreground">{task.project.name}</p>
                <p className="text-xs text-muted-foreground/70">Linked project</p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground/60 italic">No project</p>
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
            {dueDate && (
              <div>
                <p className="text-xs text-muted-foreground/70">Due date</p>
                <p className="mt-0.5 text-sm text-foreground">{dueDate}</p>
              </div>
            )}
            <div>
              <p className="text-xs text-muted-foreground/70">Created</p>
              <p className="mt-0.5 text-sm text-foreground">{createdDate}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Task</DialogTitle>
          </DialogHeader>
          <TaskForm
            task={task}
            projects={projects}
            onClose={() => setIsEditing(false)}
          />
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        onConfirm={handleDelete}
        title="Delete task"
        description={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
      />
    </div>
  )
}

export { TaskDetail }
