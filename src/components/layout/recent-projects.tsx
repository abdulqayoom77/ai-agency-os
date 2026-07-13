import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

function RecentProjects({
  projects,
}: {
  projects: { id: string; name: string }[]
}) {
  return (
    <div className="space-y-0.5 px-1.5 py-1 group-data-[collapsible=icon]:hidden">
      {projects.length === 0 ? (
        <p className="px-2 py-1.5 text-xs text-muted-foreground/60 italic">
          No recent projects
        </p>
      ) : (
        projects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-muted-foreground/70 transition-colors duration-150 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
          >
            <ArrowRightIcon className="size-3 shrink-0" />
            <span className="truncate">{project.name}</span>
            <ArrowRightIcon className="ml-auto size-3 shrink-0 opacity-40" />
          </Link>
        ))
      )}
    </div>
  )
}

export { RecentProjects }
