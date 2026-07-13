import { PageContainer } from "@/components/shared/page-container"
import { PageHeader } from "@/components/shared/page-header"
import { ClientsPage } from "@/components/clients/clients-page"

export default function ClientsListPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Clients"
        description="Manage your agency's client relationships."
      />
      <ClientsPage />
    </PageContainer>
  )
}
