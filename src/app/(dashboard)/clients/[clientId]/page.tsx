import { notFound } from "next/navigation"
import { PageContainer } from "@/components/shared/page-container"
import { getClient } from "@/lib/clients/actions"
import { ClientDetail } from "@/components/clients/client-detail"

export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ clientId: string }>
}) {
  const { clientId } = await params
  const result = await getClient(clientId)

  if (!result.success) {
    notFound()
  }

  return (
    <PageContainer>
      <ClientDetail client={result.data as never} />
    </PageContainer>
  )
}
