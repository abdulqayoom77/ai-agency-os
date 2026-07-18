import { notFound } from "next/navigation"
import { PageContainer } from "@/components/shared/page-container"
import { getProject } from "@/lib/projects/actions"
import { getClientOptions } from "@/lib/clients/actions"
import { getTasksByProject } from "@/lib/tasks/actions"
import { ProjectDetail } from "@/components/projects/project-detail"
import { AITaskBreakdown } from "@/components/ai/ai-task-breakdown"
import { AISummarize } from "@/components/ai/ai-summarize"
import { AIDrafting } from "@/components/ai/ai-drafting"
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
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ProjectDetail project={result.data} clients={clients} tasks={tasks} />
        </div>
        <div className="space-y-4">
          <AITaskBreakdown
            projectId={projectId}
            projectName={result.data.name}
            projectDescription={result.data.description || ""}
          />
          <AISummarize
            target="project"
            targetId={projectId}
            targetName={result.data.name}
          />
          <AIDrafting
            target="project"
            targetId={projectId}
            targetName={result.data.name}
          />
        </div>
      </div>
    </PageContainer>
  )
}
