import { notFound } from "next/navigation"
import { PageContainer } from "@/components/shared/page-container"
import { getTask, getTasksByProject } from "@/lib/tasks/actions"
import { getProjectOptions } from "@/lib/projects/actions"
import { TaskDetail } from "@/components/tasks/task-detail"
import type { TaskData } from "@/lib/validations/task"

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

  let relatedTasks: TaskData[] = []
  if (result.data.projectId) {
    const relatedResult = await getTasksByProject(result.data.projectId)
    if (relatedResult.success) {
      relatedTasks = relatedResult.data.filter((t) => t.id !== taskId)
    }
  }

  return (
    <PageContainer>
      <TaskDetail
        task={result.data}
        projects={projects}
        relatedTasks={relatedTasks}
      />
    </PageContainer>
  )
}
