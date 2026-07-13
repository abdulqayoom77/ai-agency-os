import { notFound } from "next/navigation"
import { PageContainer } from "@/components/shared/page-container"
import { getProject } from "@/lib/projects/actions"
import { prisma } from "@/lib/db/prisma"
import { auth } from "@/lib/auth/auth"
import { ProjectDetail } from "@/components/projects/project-detail"

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ projectId: string }>
}) {
  const { projectId } = await params
  const result = await getProject(projectId)

  if (!result.success) {
    notFound()
  }

  const session = await auth()
  const clients = await prisma.client.findMany({
    where: { userId: session?.user?.id ?? "", deletedAt: null },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  })

  return (
    <PageContainer>
      <ProjectDetail project={result.data as never} clients={clients} />
    </PageContainer>
  )
}
