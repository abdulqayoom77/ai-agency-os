"use client"

import Link from "next/link"
import { ArrowRightIcon, FolderKanbanIcon } from "lucide-react"
import { ClientAvatar } from "@/components/clients/client-avatar"
import { ProjectStatusBadge } from "@/components/projects/project-status-badge"
import type { ProjectData } from "@/lib/validations/project"

function ProjectRow({ project }: { project: ProjectData }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group flex items-center gap-4 rounded-lg px-4 py-3 transition-colors duration-150 hover:bg-muted/30"
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {project.client ? (
          <ClientAvatar name={project.client.name} size="sm" />
        ) : (
          <div className="flex size-7 items-center justify-center rounded-full bg-muted/50">
            <FolderKanbanIcon className="size-3.5 text-muted-foreground/60" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-150">
            {project.name}
          </p>
          <p className="truncate text-xs text-muted-foreground/50">
            {project.client?.name ?? "No client"}
          </p>
        </div>
      </div>

      <div className="hidden items-center gap-2 sm:flex">
        <span className="text-xs text-muted-foreground/50">
          {new Date(project.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
        </span>
        <ProjectStatusBadge status={project.status} />
      </div>

      <ArrowRightIcon className="size-3.5 text-muted-foreground/30 opacity-0 transition-all duration-150 group-hover:opacity-100" />
    </Link>
  )
}

export { ProjectRow }
