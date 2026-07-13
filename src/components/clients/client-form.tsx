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
  createClientSchema,
  updateClientSchema,
  CLIENT_STATUS_CONFIG,
} from "@/lib/validations/client"
import { createClient, updateClient } from "@/lib/clients/actions"
import type { ClientData, ClientStatus } from "@/lib/validations/client"

function ClientForm({
  client,
  onClose,
}: {
  client?: ClientData
  onClose: () => void
}) {
  const isEdit = !!client
  const router = useRouter()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverError, setServerError] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)
  const [status, setStatus] = useState<ClientStatus>(client?.status ?? "ACTIVE")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setServerError(null)
    setErrors({})

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name") as string,
      email: (formData.get("email") as string) || undefined,
      phone: (formData.get("phone") as string) || undefined,
      company: (formData.get("company") as string) || undefined,
      status,
      notes: (formData.get("notes") as string) || undefined,
    }

    const schema = isEdit ? updateClientSchema : createClientSchema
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
      actionResult = await updateClient(client.id, { success: false, error: "" }, formData)
    } else {
      actionResult = await createClient({ success: false, error: "" }, formData)
    }

    setIsPending(false)

    if (!actionResult.success) {
      setServerError(actionResult.error)
      return
    }

    router.refresh()
    toast.success(isEdit ? "Client updated" : "Client created")
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {serverError && (
        <Alert variant="error">{serverError}</Alert>
      )}

      <FormField>
        <FormFieldLabel htmlFor="name" error={!!errors.name}>Name *</FormFieldLabel>
        <Input
          id="name"
          name="name"
          placeholder="Client name"
          defaultValue={client?.name ?? ""}
          required
          autoFocus
        />
        {errors.name && <FormFieldError>{errors.name}</FormFieldError>}
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="email" error={!!errors.email}>Email</FormFieldLabel>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="client@example.com"
          defaultValue={client?.email ?? ""}
        />
        {errors.email && <FormFieldError>{errors.email}</FormFieldError>}
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="phone" error={!!errors.phone}>Phone</FormFieldLabel>
        <Input
          id="phone"
          name="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          defaultValue={client?.phone ?? ""}
        />
        {errors.phone && <FormFieldError>{errors.phone}</FormFieldError>}
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="company" error={!!errors.company}>Company</FormFieldLabel>
        <Input
          id="company"
          name="company"
          placeholder="Company name"
          defaultValue={client?.company ?? ""}
        />
        {errors.company && <FormFieldError>{errors.company}</FormFieldError>}
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="status" error={!!errors.status}>Status</FormFieldLabel>
        <Select value={status} onValueChange={(val: unknown) => setStatus(val as ClientStatus)}>
          <SelectTrigger id="status" name="status">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(CLIENT_STATUS_CONFIG).map(([value, config]) => (
              <SelectItem key={value} value={value}>
                {config.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.status && <FormFieldError>{errors.status}</FormFieldError>}
      </FormField>

      <FormField>
        <FormFieldLabel htmlFor="notes" error={!!errors.notes}>Notes</FormFieldLabel>
        <Textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Additional notes..."
          defaultValue={client?.notes ?? ""}
        />
        {errors.notes && <FormFieldError>{errors.notes}</FormFieldError>}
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
              : "Create client"}
        </Button>
      </div>
    </form>
  )
}

export { ClientForm }
