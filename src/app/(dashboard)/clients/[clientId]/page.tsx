import { notFound } from "next/navigation"
import { PageContainer } from "@/components/shared/page-container"
import { getClientWithRelations } from "@/lib/clients/actions"
import { ClientDetail } from "@/components/clients/client-detail"
import { AIDrafting } from "@/components/ai/ai-drafting"
import type { TaskStatus } from "@/lib/validations/task"

export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ clientId: string }>
}) {
  const { clientId } = await params
  const result = await getClientWithRelations(clientId)

  if (!result.success) {
    notFound()
  }

  const client = result.data
  const projects = client.projects
  const tasks = projects.flatMap((p) =>
    p.tasks.map((t) => ({ id: t.id, status: t.status as TaskStatus })),
  )

  return (
    <PageContainer>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ClientDetail client={client} projects={projects} tasks={tasks} />
        </div>
        <div className="space-y-4">
          <AIDrafting
            target="client"
            targetId={clientId}
            targetName={client.name || client.company || "Client"}
          />
        </div>
      </div>
    </PageContainer>
  )
}
