"use client"

import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"
import { ClientAvatar } from "@/components/clients/client-avatar"
import type { ProjectData } from "@/lib/validations/project"

function getAccentGradient(seed: string) {
  const colors = [
    "from-primary to-[#8b5cf6]",
    "from-emerald-500 to-teal-500",
    "from-amber-500 to-orange-500",
    "from-rose-500 to-pink-500",
    "from-blue-500 to-indigo-500",
    "from-violet-500 to-purple-500",
  ]
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}

function ProjectCard({ project }: { project: ProjectData }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group relative flex flex-col overflow-hidden rounded-xl bg-surface-elevated shadow-md shadow-black/25 ring-1 ring-border/50 transition-all duration-200 hover:shadow-lg hover:ring-border dark:shadow-black/50 dark:ring-white/8 dark:hover:ring-white/12"
    >
      <div className={`h-1 w-full bg-gradient-to-r ${getAccentGradient(project.name)}`} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-semibold text-foreground group-hover:text-primary transition-colors duration-150">
              {project.name}
            </h3>
            {project.client && (
              <div className="mt-1.5 flex items-center gap-1.5">
                <ClientAvatar name={project.client.name} size="sm" />
                <span className="truncate text-xs text-muted-foreground/70">
                  {project.client.name}
                </span>
              </div>
            )}
          </div>
          <ArrowUpRightIcon className="size-4 text-muted-foreground/30 opacity-0 transition-all duration-150 group-hover:opacity-100" />
        </div>

        <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground/70">
          <span>{new Date(project.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
        </div>
      </div>
    </Link>
  )
}

export { ProjectCard }
