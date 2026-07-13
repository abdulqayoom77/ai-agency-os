import { PageContainer } from "@/components/shared/page-container"
import { PageHeader } from "@/components/shared/page-header"
import { TasksPage } from "@/components/tasks/tasks-page"

export default function TasksListPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Tasks"
        description="Track work across projects with a kanban board."
      />
      <TasksPage />
    </PageContainer>
  )
}
