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
  createProjectSchema,
  updateProjectSchema,
  PROJECT_STATUS_CONFIG,
} from "@/lib/validations/project"
import { createProject, updateProject } from "@/lib/projects/actions"
import type { ProjectData, ProjectStatus } from "@/lib/validations/project"

type ClientOption = { id: string; name: string }

function ProjectForm({
  project,
  clients,
  onClose,
}: {
  project?: ProjectData
  clients: ClientOption[]
  onClose: () => void
}) {
  const isEdit = !!project
  const router = useRouter()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverError, setServerError] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)
  const [status, setStatus] = useState<ProjectStatus>(project?.status ?? "ACTIVE")
  const [clientId, setClientId] = useState<string>(project?.clientId ?? "")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setServerError(null)
    setErrors({})

    const formData = new FormData(e.currentTarget)

    const schema = isEdit ? updateProjectSchema : createProjectSchema
    const data = {
      name: formData.get("name") as string,
      description: (formData.get("description") as string) || undefined,
      status,
      clientId: clientId || undefined,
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
      actionResult = await updateProject(project.id, { success: false, error: "" }, formData)
    } else {
      actionResult = await createProject({ success: false, error: "" }, formData)
    }

    setIsPending(false)

    if (!actionResult.success) {
      setServerError(actionResult.error)
      return
    }

    router.refresh()
    toast.success(isEdit ? "Project updated" : "Project created")
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="hidden" name="status" value={status} />
      <input type="hidden" name="clientId" value={clientId} />

      {serverError && (
        <Alert variant="error">{serverError}</Alert>
      )}

      <FormField>
        <FormFieldLabel htmlFor="name" error={!!errors.name}>Name *</FormFieldLabel>
        <Input
          id="name"
          name="name"
          placeholder="Project name"
          defaultValue={project?.name ?? ""}
          required
          autoFocus
        />
        {errors.name && <FormFieldError>{errors.name}</FormFieldError>}
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="description" error={!!errors.description}>Description</FormFieldLabel>
        <Textarea
          id="description"
          name="description"
          rows={3}
          placeholder="Project description..."
          defaultValue={project?.description ?? ""}
        />
        {errors.description && <FormFieldError>{errors.description}</FormFieldError>}
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="clientId">Client</FormFieldLabel>
        <Select value={clientId} onValueChange={(val: unknown) => setClientId(val as string)}>
          <SelectTrigger id="clientId" name="clientId">
            <SelectValue placeholder="Select a client (optional)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">No client</SelectItem>
            {clients.map((client) => (
              <SelectItem key={client.id} value={client.id}>
                {client.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="status">Status</FormFieldLabel>
        <Select value={status} onValueChange={(val: unknown) => setStatus(val as ProjectStatus)}>
          <SelectTrigger id="status" name="status">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(PROJECT_STATUS_CONFIG).map(([value, config]) => (
              <SelectItem key={value} value={value}>
                {config.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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
              : "Create project"}
        </Button>
      </div>
    </form>
  )
}

export { ProjectForm }
