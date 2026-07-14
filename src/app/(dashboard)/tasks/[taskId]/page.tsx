import { notFound } from "next/navigation"
import { PageContainer } from "@/components/shared/page-container"
import { getTask } from "@/lib/tasks/actions"
import { getProjectOptions } from "@/lib/projects/actions"
import { TaskDetail } from "@/components/tasks/task-detail"

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ taskId: string }>
}) {
  const { taskId } = await params
  const [result, projectsResult] = await Promise.all([
    getTask(taskId),
    getProjectOptions(),
  ])

  if (!result.success) {
    notFound()
  }

  const projects = projectsResult.success ? projectsResult.data : []

  return (
    <PageContainer>
      <TaskDetail task={result.data} projects={projects} />
    </PageContainer>
  )
}
