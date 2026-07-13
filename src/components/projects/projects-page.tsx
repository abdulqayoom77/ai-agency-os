import { getProjects } from "@/lib/projects/actions"
import { prisma } from "@/lib/db/prisma"
import { auth } from "@/lib/auth/auth"
import { ProjectList } from "@/components/projects/project-list"
import { Alert } from "@/components/shared/alert"

async function ProjectsPage() {
  const result = await getProjects()

  if (!result.success) {
    return <Alert variant="error">{result.error}</Alert>
  }

  const session = await auth()
  const clients = await prisma.client.findMany({
    where: { userId: session?.user?.id ?? "", deletedAt: null },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  })

  return <ProjectList projects={result.data as never[]} clients={clients} />
}

export { ProjectsPage }
