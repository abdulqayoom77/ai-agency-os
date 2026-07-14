"use client"

import { useState, useMemo } from "react"
import {
  SearchIcon,
  FolderKanbanIcon,
  PlusIcon,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { EmptyState } from "@/components/shared/empty-state"
import { ProjectCard } from "@/components/projects/project-card"
import { ProjectRow } from "@/components/projects/project-row"
import { ProjectForm } from "@/components/projects/project-form"
import { PROJECT_STATUS_CONFIG } from "@/lib/validations/project"
import type { ProjectStatus, ProjectData } from "@/lib/validations/project"

type ClientOption = { id: string; name: string }

const statusFilters = [
  { value: "ALL" as const, label: "All" },
  ...Object.entries(PROJECT_STATUS_CONFIG).map(([value, config]) => ({
    value: value as ProjectStatus,
    label: config.label,
  })),
]

function ProjectList({
  projects,
  clients,
}: {
  projects: ProjectData[]
  clients: ClientOption[]
}) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | "ALL">("ALL")
  const [showForm, setShowForm] = useState(false)

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        search === "" ||
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.client?.name?.toLowerCase().includes(search.toLowerCase())

      const matchesStatus = statusFilter === "ALL" || project.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [projects, search, statusFilter])

  const activeProjects = filtered.filter((p) => p.status === "ACTIVE")
  const otherProjects = filtered.filter((p) => p.status !== "ACTIVE")

  const stats = useMemo(() => {
    return {
      total: projects.length,
      active: projects.filter((p) => p.status === "ACTIVE").length,
    }
  }, [projects])

  if (projects.length === 0) {
    return (
      <>
        <EmptyState
          icon={FolderKanbanIcon}
          title="No projects yet"
          description="Get started by creating your first project. Projects help you organize work for your clients."
          action={
            <Button onClick={() => setShowForm(true)}>
              <PlusIcon className="size-4" />
              New Project
            </Button>
          }
        />
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New Project</DialogTitle>
            </DialogHeader>
            <ProjectForm clients={clients} onClose={() => setShowForm(false)} />
          </DialogContent>
        </Dialog>
      </>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-6 text-sm">
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-foreground">{stats.total}</span>
          <span className="text-muted-foreground/80">projects</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-emerald-600 dark:text-emerald-400">{stats.active}</span>
          <span className="text-muted-foreground/80">active</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <SearchIcon className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/50" />
          <Input
            placeholder="Filter projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            aria-label="Filter projects"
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
            New Project
          </Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No projects match your filters."
          description="Try adjusting your search or filter criteria."
          className="border-dashed"
        />
      ) : (
        <div className="space-y-6">
          {activeProjects.length > 0 && (
            <section>
              <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground/60">
                Active
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {activeProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </section>
          )}

          {otherProjects.length > 0 && (
            <section>
              <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground/60">
                Other
              </h3>
              <div className="overflow-hidden rounded-xl border border-border/40 bg-card shadow-sm shadow-black/20 dark:shadow-black/40 dark:ring-1 dark:ring-white/8">
                {otherProjects.map((project) => (
                  <ProjectRow key={project.id} project={project} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      <p className="text-xs text-muted-foreground/70">
        Showing {filtered.length} of {projects.length} projects
      </p>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Project</DialogTitle>
          </DialogHeader>
          <ProjectForm clients={clients} onClose={() => setShowForm(false)} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export { ProjectList }
