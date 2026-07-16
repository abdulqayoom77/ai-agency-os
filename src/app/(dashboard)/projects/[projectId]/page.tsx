import { notFound } from "next/navigation"
import { PageContainer } from "@/components/shared/page-container"
import { getProject } from "@/lib/projects/actions"
import { getClientOptions } from "@/lib/clients/actions"
import { getTasksByProject } from "@/lib/tasks/actions"
import { ProjectDetail } from "@/components/projects/project-detail"
import type { TaskData } from "@/lib/validations/task"

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ projectId: string }>
}) {
  const { projectId } = await params
  const [result, clientsResult, tasksResult] = await Promise.all([
    getProject(projectId),
    getClientOptions(),
    getTasksByProject(projectId),
  ])

  if (!result.success) {
    notFound()
  }

  const clients = clientsResult.success ? clientsResult.data : []
  const tasks: TaskData[] = tasksResult.success ? tasksResult.data : []

  return (
    <PageContainer>
      <ProjectDetail project={result.data} clients={clients} tasks={tasks} />
    </PageContainer>
  )
}
