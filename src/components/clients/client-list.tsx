"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { SearchIcon, UsersIcon, PlusIcon, MailIcon, PhoneIcon, BuildingIcon, ArrowRightIcon } from "lucide-react"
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
import { ClientAvatar } from "@/components/clients/client-avatar"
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

  const stats = useMemo(() => {
    return {
      total: clients.length,
      active: clients.filter((c) => c.status === "ACTIVE").length,
      inactive: clients.filter((c) => c.status === "INACTIVE").length,
      leads: clients.filter((c) => c.status === "LEAD").length,
    }
  }, [clients])

  if (clients.length === 0) {
    return (
      <>
        <EmptyState
          icon={UsersIcon}
          title="No clients yet"
          description="Get started by adding your first client. Clients help you organize projects, track communications, and manage relationships."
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
    <div className="space-y-5">
      {/* Stats row */}
      <div className="flex items-center gap-6 text-sm">
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-foreground">{stats.total}</span>
          <span className="text-muted-foreground/80">total</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-emerald-600 dark:text-emerald-400">{stats.active}</span>
          <span className="text-muted-foreground/80">active</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-muted-foreground/80">{stats.inactive}</span>
          <span className="text-muted-foreground/80">inactive</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-amber-600 dark:text-amber-400">{stats.leads}</span>
          <span className="text-muted-foreground/80">leads</span>
        </div>
      </div>

      {/* Search + filters + add */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <SearchIcon className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />
          <Input
            placeholder="Search clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            aria-label="Search clients"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-lg border border-border/50 bg-muted/30 p-0.5">
            {statusFilters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setStatusFilter(filter.value)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all duration-150 ${
                  statusFilter === filter.value
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground/80 hover:text-foreground"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <Button size="sm" onClick={() => setShowForm(true)}>
            <PlusIcon className="size-4" />
            Add Client
          </Button>
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No clients match your filters."
          description="Try adjusting your search or filter criteria."
          className="border-dashed"
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-border/50 bg-card shadow-sm shadow-black/20 dark:shadow-black/40 dark:ring-1 dark:ring-white/8">
          <Table>
            <TableCaption className="sr-only">Client list</TableCaption>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[300px]">Client</TableHead>
                <TableHead className="hidden sm:table-cell">Contact</TableHead>
                <TableHead className="hidden md:table-cell">Company</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden lg:table-cell">Since</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((client) => (
                <TableRow key={client.id} className="group hover:bg-muted/30 transition-colors">
                  <TableCell>
                    <Link
                      href={`/clients/${client.id}`}
                      className="flex items-center gap-3 transition-colors duration-150 hover:text-primary"
                    >
                      <ClientAvatar name={client.name} />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground group-hover:text-primary">
                          {client.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground/70 sm:hidden">
                          {client.email ?? "No email"}
                        </p>
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <div className="flex flex-col gap-0.5">
                      {client.email && (
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground/70">
                          <MailIcon className="size-3 text-muted-foreground/40" />
                          {client.email}
                        </span>
                      )}
                      {client.phone && (
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground/70">
                          <PhoneIcon className="size-3 text-muted-foreground/40" />
                          {client.phone}
                        </span>
                      )}
                      {!client.email && !client.phone && (
                        <span className="text-xs text-muted-foreground/40">—</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {client.company ? (
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground/70">
                        <BuildingIcon className="size-3 text-muted-foreground/40" />
                        {client.company}
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground/40">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={client.status} />
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <span className="text-xs text-muted-foreground/80">
                      {new Date(client.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/clients/${client.id}`}
                      className="flex size-7 items-center justify-center rounded-lg text-muted-foreground/30 opacity-0 transition-all duration-150 hover:bg-muted/50 hover:text-foreground group-hover:opacity-100"
                    >
                      <ArrowRightIcon className="size-3.5" />
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <p className="text-xs text-muted-foreground/70">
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
