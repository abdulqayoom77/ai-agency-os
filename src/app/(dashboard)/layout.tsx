import { redirect } from "next/navigation"
import { auth } from "@/lib/auth/auth"
import { prisma } from "@/lib/db/prisma"
import { DashboardLayout } from "@/components/layout/dashboard-layout"

export default async function DashboardGroupLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/login")
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true },
  })

  if (!user) {
    redirect("/login")
  }

  const userId = user.id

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
    <DashboardLayout projects={projects} clients={clients} demo={session.user.isDemo}>{children}</DashboardLayout>
  )
}
