"use client"

import { useState, useTransition } from "react"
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
  ClockIcon,
  AlertTriangleIcon,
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
import { TaskRelated } from "@/components/tasks/task-related"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { deleteTask, updateTaskStatus } from "@/lib/tasks/actions"
import { getDaysOverdue, STATUS_BUTTON_STYLES, STATUS_BUTTON_ACTIVE_STYLES } from "@/lib/tasks/task-utils"
import {
  TASK_STATUS_CONFIG,
  type TaskStatus,
  type TaskData,
} from "@/lib/validations/task"

type ProjectOption = { id: string; name: string }

function TaskDetail({
  task,
  projects,
  relatedTasks,
}: {
  task: TaskData
  projects: ProjectOption[]
  relatedTasks: TaskData[]
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [currentStatus, setCurrentStatus] = useState<TaskStatus>(task.status)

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

  function handleEditSave() {
    setIsEditing(false)
    toast.success("Task updated")
  }

  async function handleStatusChange(status: TaskStatus) {
    if (status === currentStatus) return

    const previousStatus = currentStatus
    setCurrentStatus(status)

    const result = await updateTaskStatus(task.id, status)

    if (!result.success) {
      setCurrentStatus(previousStatus)
      toast.error("Failed to update status", { description: result.error })
    } else {
      toast.success(`Status changed to ${TASK_STATUS_CONFIG[status].label}`)
      startTransition(() => router.refresh())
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

  const updatedDate = new Date(task.updatedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  const now = useState(() => new Date())[0]
  const isOverdue = task.dueDate && currentStatus !== "DONE" ? new Date(task.dueDate) < now : false
  const daysOverdue = isOverdue ? getDaysOverdue(task.dueDate!, now) : 0

  return (
    <div className="space-y-6">
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <button onClick={() => router.push("/tasks")} className="transition-colors hover:text-foreground">
          Tasks
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{task.title}</span>
      </nav>

      {isOverdue && (
        <div className="flex items-center gap-3 rounded-lg border border-red-500/30 bg-red-500/5 px-4 py-3">
          <AlertTriangleIcon className="size-5 text-red-500" />
          <p className="text-sm font-medium text-red-600 dark:text-red-400">
            This task is {daysOverdue} {daysOverdue === 1 ? "day" : "days"} overdue
          </p>
        </div>
      )}

      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-full bg-muted/50">
            <ListTodoIcon className="size-5 text-muted-foreground/80" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-foreground">{task.title}</h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <TaskPriorityBadge priority={task.priority} />
              <TaskStatusDot status={currentStatus} />
              {task.project && <span className="text-sm text-muted-foreground/80">{task.project.name}</span>}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
            <PencilIcon className="size-4" />
            Edit
          </Button>
          <Button variant="destructive" size="sm" onClick={() => setShowDeleteConfirm(true)} disabled={isDeleting}>
            <TrashIcon className="size-4" />
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>

      <Card variant="glass" size="sm">
        <CardContent className="py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium text-muted-foreground/70">Status:</span>
            {(Object.keys(TASK_STATUS_CONFIG) as TaskStatus[]).map((status) => {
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
                  {TASK_STATUS_CONFIG[status].label}
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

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
              <p className="text-sm leading-relaxed text-foreground/80 whitespace-pre-wrap">{task.description}</p>
            ) : (
              <p className="text-sm text-muted-foreground/60 italic">No description added</p>
            )}
          </CardContent>
        </Card>

        <Card variant="glass" size="sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderKanbanIcon className="size-4 text-muted-foreground/80" />
              Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground/70">Status</span>
              <TaskStatusDot status={currentStatus} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground/70">Priority</span>
              <TaskPriorityBadge priority={task.priority} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground/70">Project</span>
              {task.project ? (
                <span className="text-sm font-medium text-foreground">{task.project.name}</span>
              ) : (
                <span className="text-sm text-muted-foreground/60 italic">None</span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card variant="glass" size="sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClockIcon className="size-4 text-muted-foreground/80" />
              Timeline
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {dueDate && (
              <div className="flex items-center gap-2">
                <CalendarIcon className="size-3.5 text-muted-foreground/60" />
                <div>
                  <p className="text-xs text-muted-foreground/70">Due date</p>
                  <p className={`mt-0.5 text-sm ${isOverdue ? "font-medium text-red-600 dark:text-red-400" : "text-foreground"}`}>
                    {dueDate}
                  </p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-2">
              <ClockIcon className="size-3.5 text-muted-foreground/60" />
              <div>
                <p className="text-xs text-muted-foreground/70">Created</p>
                <p className="mt-0.5 text-sm text-foreground">{createdDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ClockIcon className="size-3.5 text-muted-foreground/60" />
              <div>
                <p className="text-xs text-muted-foreground/70">Updated</p>
                <p className="mt-0.5 text-sm text-foreground">{updatedDate}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {task.project && relatedTasks.length > 0 && (
        <TaskRelated tasks={relatedTasks} projectName={task.project.name} />
      )}

      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Task</DialogTitle>
          </DialogHeader>
          <TaskForm task={task} projects={projects} onClose={handleEditSave} />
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
