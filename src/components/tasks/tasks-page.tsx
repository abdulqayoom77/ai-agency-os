import { getTasks } from "@/lib/tasks/actions"
import { getProjectOptions } from "@/lib/projects/actions"
import { KanbanBoard } from "@/components/tasks/kanban-board"
import { Alert } from "@/components/shared/alert"

async function TasksPage() {
  const [tasksResult, projectsResult] = await Promise.all([
    getTasks(),
    getProjectOptions(),
  ])

  if (!tasksResult.success) {
    return <Alert variant="error">{tasksResult.error}</Alert>
  }

  const projects = projectsResult.success ? projectsResult.data : []

  return <KanbanBoard tasks={tasksResult.data} projects={projects} />
}

export { TasksPage }
