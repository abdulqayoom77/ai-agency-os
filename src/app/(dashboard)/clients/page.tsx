import { PageContainer } from "@/components/shared/page-container"
import { SectionHeader } from "@/components/shared/section-header"
import { ClientsPage } from "@/components/clients/clients-page"

export default function ClientsListPage() {
  return (
    <PageContainer>
      <SectionHeader
        title="Clients"
        description="Manage your agency's client relationships."
      />
      <ClientsPage />
    </PageContainer>
  )
}
