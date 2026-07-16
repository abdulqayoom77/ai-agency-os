"use client"

import Link from "next/link"
import { FolderKanbanIcon, ArrowRightIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectStatusBadge } from "@/components/projects/project-status-badge"
import type { ProjectStatus } from "@/lib/validations/project"

type ClientProject = {
  id: string
  name: string
  status: string
  createdAt: Date
  tasks: { id: string; status: string }[]
}

function ClientProjectList({ projects }: { projects: ClientProject[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FolderKanbanIcon className="size-4 text-muted-foreground/80" />
          Projects
          <span className="ml-auto text-xs font-normal text-muted-foreground/70">
            {projects.length}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/30 py-8 text-center">
            <FolderKanbanIcon className="mb-2 size-8 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground/70">No projects yet</p>
            <p className="mt-1 text-xs text-muted-foreground/60">
              Assign projects to this client from the project page
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="flex items-center gap-3 rounded-md px-2 py-2 transition-colors hover:bg-muted/50"
              >
                <span className="flex-1 truncate text-sm text-foreground/80">
                  {project.name}
                </span>
                <ProjectStatusBadge status={project.status as ProjectStatus} />
                <ArrowRightIcon className="size-3.5 text-muted-foreground/40" />
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export { ClientProjectList }
