"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { ArrowLeftIcon, PencilIcon, TrashIcon, MailIcon, PhoneIcon, BuildingIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { StatusBadge } from "@/components/clients/status-badge"
import { ClientForm } from "@/components/clients/client-form"
import { Alert } from "@/components/shared/alert"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { deleteClient } from "@/lib/clients/actions"
import type { ClientData } from "@/lib/validations/client"

function ClientDetail({ client }: { client: ClientData }) {
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  async function handleDelete() {
    setIsDeleting(true)
    setDeleteError(null)
    const result = await deleteClient(client.id)
    setIsDeleting(false)

    if (result.success) {
      toast.success("Client deleted")
      router.push("/clients")
    } else {
      setDeleteError(result.error)
      toast.error(result.error)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push("/clients")}
        >
          <ArrowLeftIcon className="size-4" />
          Back to clients
        </Button>
        <div className="flex gap-2">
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

      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">{client.name}</h1>
          <div className="mt-1 flex items-center gap-2">
            <StatusBadge status={client.status} />
            <span className="text-sm text-muted-foreground">
              Created {new Date(client.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <MailIcon className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">Email</span>
              <span>{client.email ?? "—"}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <PhoneIcon className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">Phone</span>
              <span>{client.phone ?? "—"}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <BuildingIcon className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">Company</span>
              <span>{client.company ?? "—"}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>
          <CardContent>
            {client.notes ? (
              <p className="text-sm whitespace-pre-wrap">{client.notes}</p>
            ) : (
              <p className="text-sm text-muted-foreground">No notes</p>
            )}
          </CardContent>
        </Card>
      </div>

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

      <ConfirmDialog
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        onConfirm={handleDelete}
        title="Delete client"
        description={`Are you sure you want to delete ${client.name}? This action cannot be undone.`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
      />

      {deleteError && (
        <Alert variant="error">{deleteError}</Alert>
      )}
    </div>
  )
}

export { ClientDetail }
