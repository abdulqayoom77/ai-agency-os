import { getProjects } from "@/lib/projects/actions"
import { getClientOptions } from "@/lib/clients/actions"
import { ProjectList } from "@/components/projects/project-list"
import { Alert } from "@/components/shared/alert"

async function ProjectsPage() {
  const [projectsResult, clientsResult] = await Promise.all([
    getProjects(),
    getClientOptions(),
  ])

  if (!projectsResult.success) {
    return <Alert variant="error">{projectsResult.error}</Alert>
  }

  const clients = clientsResult.success ? clientsResult.data : []

  return <ProjectList projects={projectsResult.data} clients={clients} />
}

export { ProjectsPage }
