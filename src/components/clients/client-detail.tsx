"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import {
  PencilIcon,
  TrashIcon,
  MailIcon,
  PhoneIcon,
  BuildingIcon,
  CalendarIcon,
  CopyIcon,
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
import { StatusBadge } from "@/components/clients/status-badge"
import { ClientAvatar } from "@/components/clients/client-avatar"
import { ClientForm } from "@/components/clients/client-form"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { deleteClient } from "@/lib/clients/actions"
import type { ClientData } from "@/lib/validations/client"

function ClientDetail({ client }: { client: ClientData }) {
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleDelete() {
    setIsDeleting(true)
    const result = await deleteClient(client.id)
    setIsDeleting(false)

    if (result.success) {
      toast.success("Client deleted")
      router.push("/clients")
    } else {
      toast.error(result.error)
    }
  }

  const createdDate = new Date(client.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <button
          onClick={() => router.push("/clients")}
          className="transition-colors hover:text-foreground"
        >
          Clients
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{client.name}</span>
      </nav>

      {/* Profile header */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-4">
          <ClientAvatar name={client.name} size="md" />
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              {client.name}
            </h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <StatusBadge status={client.status} />
              {client.company && (
                <span className="flex items-center gap-1 text-sm text-muted-foreground/80">
                  <BuildingIcon className="size-3.5" />
                  {client.company}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {client.email && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(`mailto:${client.email}`, "_blank")}
            >
              <MailIcon className="size-4" />
              Email
            </Button>
          )}
          {client.phone && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(`tel:${client.phone}`, "_blank")}
            >
              <PhoneIcon className="size-4" />
              Call
            </Button>
          )}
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

      {/* Content grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Contact information */}
        <Card className="sm:col-span-2">
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-sm">
                <div className="flex size-8 items-center justify-center rounded-lg bg-muted/50">
                  <MailIcon className="size-4 text-muted-foreground/80" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground/70">Email</p>
                  {client.email ? (
                    <a
                      href={`mailto:${client.email}`}
                      className="text-sm font-medium text-foreground transition-colors hover:text-primary"
                    >
                      {client.email}
                    </a>
                  ) : (
                    <p className="text-sm text-muted-foreground/60">—</p>
                  )}
                </div>
              </div>
              {client.email && (
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(client.email!)
                    toast.success("Email copied")
                  }}
                  className="rounded-lg p-1.5 text-muted-foreground/30 transition-colors hover:bg-muted/50 hover:text-foreground"
                >
                  <CopyIcon className="size-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-sm">
                <div className="flex size-8 items-center justify-center rounded-lg bg-muted/50">
                  <PhoneIcon className="size-4 text-muted-foreground/80" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground/70">Phone</p>
                  {client.phone ? (
                    <a
                      href={`tel:${client.phone}`}
                      className="text-sm font-medium text-foreground transition-colors hover:text-primary"
                    >
                      {client.phone}
                    </a>
                  ) : (
                    <p className="text-sm text-muted-foreground/60">—</p>
                  )}
                </div>
              </div>
              {client.phone && (
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(client.phone!)
                    toast.success("Phone copied")
                  }}
                  className="rounded-lg p-1.5 text-muted-foreground/30 transition-colors hover:bg-muted/50 hover:text-foreground"
                >
                  <CopyIcon className="size-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-sm">
                <div className="flex size-8 items-center justify-center rounded-lg bg-muted/50">
                  <BuildingIcon className="size-4 text-muted-foreground/80" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground/70">Company</p>
                  {client.company ? (
                    <p className="text-sm font-medium text-foreground">{client.company}</p>
                  ) : (
                    <p className="text-sm text-muted-foreground/60">—</p>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notes */}
        <Card variant="glass" size="sm">
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>
          <CardContent>
            {client.notes ? (
              <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground/80">
                {client.notes}
              </p>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/30 py-8 text-center">
                <p className="text-sm text-muted-foreground/70">No notes yet</p>
                <p className="mt-1 text-xs text-muted-foreground/60">
                  Add notes about this client
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Metadata */}
        <Card variant="glass" size="sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="size-4 text-muted-foreground/80" />
              Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground/70">Created</p>
              <p className="mt-0.5 text-sm text-foreground">{createdDate}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground/70">Client ID</p>
              <p className="mt-0.5 text-sm font-mono text-foreground">{client.id.slice(0, 8)}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Edit dialog */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Client</DialogTitle>
          </DialogHeader>
          <ClientForm
            client={client}
            onClose={() => setIsEditing(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        onConfirm={handleDelete}
        title="Delete client"
        description={`Are you sure you want to delete ${client.name}? This action cannot be undone.`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
      />
    </div>
  )
}

export { ClientDetail }
