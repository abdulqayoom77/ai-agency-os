"use client"

import { useState, useMemo } from "react"
import { SearchIcon, UsersIcon, PlusIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/clients/status-badge"
import { ClientForm } from "@/components/clients/client-form"
import { CLIENT_STATUS_CONFIG } from "@/lib/validations/client"
import type { ClientStatus } from "@/lib/validations/client"

type Client = {
  id: string
  name: string
  email: string | null
  phone: string | null
  company: string | null
  status: ClientStatus
  createdAt: Date
}

const statusFilters = [
  { value: "ALL" as const, label: "All" },
  ...Object.entries(CLIENT_STATUS_CONFIG).map(([value, config]) => ({
    value: value as ClientStatus,
    label: config.label,
  })),
]

function ClientList({ clients }: { clients: Client[] }) {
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

  if (showForm) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Add Client</CardTitle>
        </CardHeader>
        <CardContent>
          <ClientForm onClose={() => setShowForm(false)} />
        </CardContent>
      </Card>
    )
  }

  if (clients.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed p-12 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
          <UsersIcon className="size-6 text-muted-foreground" />
        </div>
        <h3 className="mt-4 text-lg font-semibold">No clients yet</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Get started by adding your first client.
        </p>
        <Button className="mt-4" onClick={() => setShowForm(true)}>
          <PlusIcon className="size-4" />
          Add Client
        </Button>
      </div>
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
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center">
          <p className="text-sm text-muted-foreground">No clients match your filters.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <caption className="sr-only">Client list</caption>
            <thead>
              <tr className="border-b bg-muted/50 text-left">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="hidden px-4 py-3 font-medium sm:table-cell">Email</th>
                <th className="hidden px-4 py-3 font-medium md:table-cell">Company</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="hidden px-4 py-3 font-medium lg:table-cell">Created</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((client) => (
                <tr
                  key={client.id}
                  className="border-b last:border-b-0 hover:bg-muted/50"
                >
                  <td className="px-4 py-3 font-medium">{client.name}</td>
                  <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                    {client.email ?? "—"}
                  </td>
                  <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                    {client.company ?? "—"}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={client.status} />
                  </td>
                  <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                    {new Date(client.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Showing {filtered.length} of {clients.length} clients
      </p>
    </div>
  )
}

export { ClientList }
export type { Client }
