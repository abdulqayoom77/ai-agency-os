"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FormField, FormFieldLabel, FormFieldError } from "@/components/shared/form-field"
import { Alert } from "@/components/shared/alert"
import {
  createTaskSchema,
  updateTaskSchema,
  TASK_STATUS_CONFIG,
  TASK_PRIORITY_CONFIG,
} from "@/lib/validations/task"
import { createTask, updateTask } from "@/lib/tasks/actions"
import type { TaskData, TaskStatus, TaskPriority } from "@/lib/validations/task"

type ProjectOption = { id: string; name: string }

function TaskForm({
  task,
  projects,
  onClose,
}: {
  task?: TaskData
  projects: ProjectOption[]
  onClose: () => void
}) {
  const isEdit = !!task
  const router = useRouter()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverError, setServerError] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? "TODO")
  const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? "MEDIUM")
  const [projectId, setProjectId] = useState<string>(task?.projectId ?? "")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setServerError(null)
    setErrors({})

    const formData = new FormData(e.currentTarget)

    const schema = isEdit ? updateTaskSchema : createTaskSchema
    const data = {
      title: formData.get("title") as string,
      description: (formData.get("description") as string) || undefined,
      status,
      priority,
      dueDate: (formData.get("dueDate") as string) || undefined,
      projectId: projectId || undefined,
    }

    const result = schema.safeParse(data)

    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0] as string
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message
        }
      }
      setErrors(fieldErrors)
      return
    }

    setIsPending(true)

    let actionResult
    if (isEdit) {
      actionResult = await updateTask(task.id, { success: false, error: "" }, formData)
    } else {
      actionResult = await createTask({ success: false, error: "" }, formData)
    }

    setIsPending(false)

    if (!actionResult.success) {
      setServerError(actionResult.error)
      return
    }

    router.refresh()
    toast.success(isEdit ? "Task updated" : "Task created")
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="hidden" name="status" value={status} />
      <input type="hidden" name="priority" value={priority} />
      <input type="hidden" name="projectId" value={projectId} />

      {serverError && (
        <Alert variant="error">{serverError}</Alert>
      )}

      <FormField>
        <FormFieldLabel htmlFor="title" error={!!errors.title}>Title *</FormFieldLabel>
        <Input
          id="title"
          name="title"
          placeholder="Task title"
          defaultValue={task?.title ?? ""}
          required
          autoFocus
        />
        {errors.title && <FormFieldError>{errors.title}</FormFieldError>}
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="description" error={!!errors.description}>Description</FormFieldLabel>
        <Textarea
          id="description"
          name="description"
          rows={3}
          placeholder="Task description..."
          defaultValue={task?.description ?? ""}
        />
        {errors.description && <FormFieldError>{errors.description}</FormFieldError>}
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="projectId">Project *</FormFieldLabel>
        <Select value={projectId} onValueChange={(val: unknown) => setProjectId(val as string)}>
          <SelectTrigger id="projectId" name="projectId">
            <SelectValue placeholder="Select a project" />
          </SelectTrigger>
          <SelectContent>
            {projects.map((project) => (
              <SelectItem key={project.id} value={project.id}>
                {project.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.projectId && <FormFieldError>{errors.projectId}</FormFieldError>}
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="status">Status</FormFieldLabel>
        <Select value={status} onValueChange={(val: unknown) => setStatus(val as TaskStatus)}>
          <SelectTrigger id="status" name="status">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(TASK_STATUS_CONFIG).map(([value, config]) => (
              <SelectItem key={value} value={value}>
                {config.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="priority">Priority</FormFieldLabel>
        <Select value={priority} onValueChange={(val: unknown) => setPriority(val as TaskPriority)}>
          <SelectTrigger id="priority" name="priority">
            <SelectValue placeholder="Select priority" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(TASK_PRIORITY_CONFIG).map(([value, config]) => (
              <SelectItem key={value} value={value}>
                {config.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="dueDate">Due Date</FormFieldLabel>
        <Input
          id="dueDate"
          name="dueDate"
          type="date"
          defaultValue={
            task?.dueDate
              ? new Date(task.dueDate).toISOString().split("T")[0]
              : ""
          }
        />
      </FormField>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="ghost" onClick={onClose} disabled={isPending}>
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending
            ? isEdit
              ? "Saving..."
              : "Creating..."
            : isEdit
              ? "Save changes"
              : "Create task"}
        </Button>
      </div>
    </form>
  )
}

export { TaskForm }
