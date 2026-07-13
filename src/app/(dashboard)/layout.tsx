import { getAuthenticatedUserId } from "@/lib/auth/helpers"
import { prisma } from "@/lib/db/prisma"
import { DashboardLayout } from "@/components/layout/dashboard-layout"

export default async function DashboardGroupLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const userId = await getAuthenticatedUserId()

  const [projects, clients] = await Promise.all([
    prisma.project.findMany({
      where: { userId, deletedAt: null },
      select: { id: true, name: true },
      orderBy: { updatedAt: "desc" },
      take: 5,
    }),
    prisma.client.findMany({
      where: { userId, deletedAt: null },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
      take: 20,
    }),
  ])

  return (
    <DashboardLayout projects={projects} clients={clients}>{children}</DashboardLayout>
  )
}
