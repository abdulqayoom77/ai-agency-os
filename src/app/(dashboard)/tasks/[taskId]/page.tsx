import { notFound } from "next/navigation"
import { PageContainer } from "@/components/shared/page-container"
import { getTask } from "@/lib/tasks/actions"
import { prisma } from "@/lib/db/prisma"
import { auth } from "@/lib/auth/auth"
import { TaskDetail } from "@/components/tasks/task-detail"

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ taskId: string }>
}) {
  const { taskId } = await params
  const result = await getTask(taskId)

  if (!result.success) {
    notFound()
  }

  const session = await auth()
  const projects = await prisma.project.findMany({
    where: { userId: session?.user?.id ?? "", deletedAt: null },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  })

  return (
    <PageContainer>
      <TaskDetail task={result.data as never} projects={projects} />
    </PageContainer>
  )
}
