import { getTasks } from "@/lib/tasks/actions"
import { prisma } from "@/lib/db/prisma"
import { auth } from "@/lib/auth/auth"
import { KanbanBoard } from "@/components/tasks/kanban-board"
import { Alert } from "@/components/shared/alert"

async function TasksPage() {
  const result = await getTasks()

  if (!result.success) {
    return <Alert variant="error">{result.error}</Alert>
  }

  const session = await auth()
  const projects = await prisma.project.findMany({
    where: { userId: session?.user?.id ?? "", deletedAt: null },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  })

  return <KanbanBoard tasks={result.data as never[]} projects={projects} />
}

export { TasksPage }
