import { PageContainer } from "@/components/shared/page-container"
import { PageHeader } from "@/components/shared/page-header"
import { ProjectsPage } from "@/components/projects/projects-page"

export default function ProjectsListPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Projects"
        description="Manage your agency's projects and track progress."
      />
      <ProjectsPage />
    </PageContainer>
  )
}
