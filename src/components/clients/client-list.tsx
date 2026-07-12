"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { SearchIcon, UsersIcon, PlusIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/clients/status-badge"
import { ClientForm } from "@/components/clients/client-form"
import { CLIENT_STATUS_CONFIG } from "@/lib/validations/client"
import type { ClientStatus, ClientData } from "@/lib/validations/client"

const statusFilters = [
  { value: "ALL" as const, label: "All" },
  ...Object.entries(CLIENT_STATUS_CONFIG).map(([value, config]) => ({
    value: value as ClientStatus,
    label: config.label,
  })),
]

function ClientList({ clients }: { clients: ClientData[] }) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<ClientStatus | "ALL">("ALL")
  const [showForm, setShowForm] = useState(false)

  const filtered = useMemo(() => {
    return clients.filter((client) => {
      const matchesSearch =
        search === "" ||
        client.name.toLowerCase().includes(search.toLowerCase()) ||
        client.email?.toLowerCase().includes(search.toLowerCase()) ||
        client.company?.toLowerCase().includes(search.toLowerCase())

      const matchesStatus = statusFilter === "ALL" || client.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [clients, search, statusFilter])

  if (clients.length === 0) {
    return (
      <>
        <EmptyState
          icon={UsersIcon}
          title="No clients yet"
          description="Get started by adding your first client."
          action={
            <Button onClick={() => setShowForm(true)}>
              <PlusIcon className="size-4" />
              Add Client
            </Button>
          }
        />
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Client</DialogTitle>
            </DialogHeader>
            <ClientForm onClose={() => setShowForm(false)} />
          </DialogContent>
        </Dialog>
      </>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <SearchIcon className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, email, or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            aria-label="Search clients"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {statusFilters.map((filter) => (
              <Button
                key={filter.value}
                variant={statusFilter === filter.value ? "default" : "ghost"}
                size="sm"
                onClick={() => setStatusFilter(filter.value)}
              >
                {filter.label}
              </Button>
            ))}
          </div>
          <Button size="sm" onClick={() => setShowForm(true)}>
            <PlusIcon className="size-4" />
            Add Client
          </Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No clients match your filters."
          className="border-dashed"
        />
      ) : (
        <div className="overflow-hidden rounded-xl border">
          <Table>
            <TableCaption className="sr-only">Client list</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden sm:table-cell">Email</TableHead>
                <TableHead className="hidden md:table-cell">Company</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden lg:table-cell">Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((client) => (
                <TableRow key={client.id}>
                  <TableCell className="font-medium">
                    <Link
                      href={`/clients/${client.id}`}
                      className="hover:underline"
                    >
                      {client.name}
                    </Link>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">
                    {client.email ?? "—"}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {client.company ?? "—"}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={client.status} />
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">
                    {new Date(client.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Showing {filtered.length} of {clients.length} clients
      </p>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Client</DialogTitle>
          </DialogHeader>
          <ClientForm onClose={() => setShowForm(false)} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export { ClientList }
