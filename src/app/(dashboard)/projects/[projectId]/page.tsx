import { notFound } from "next/navigation"
import { PageContainer } from "@/components/shared/page-container"
import { getProject } from "@/lib/projects/actions"
import { getClientOptions } from "@/lib/clients/actions"
import { ProjectDetail } from "@/components/projects/project-detail"

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ projectId: string }>
}) {
  const { projectId } = await params
  const [result, clientsResult] = await Promise.all([
    getProject(projectId),
    getClientOptions(),
  ])

  if (!result.success) {
    notFound()
  }

  const clients = clientsResult.success ? clientsResult.data : []

  return (
    <PageContainer>
      <ProjectDetail project={result.data} clients={clients} />
    </PageContainer>
  )
}
