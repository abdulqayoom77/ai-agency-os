"use server"

import { getAuthenticatedUserId, getOrganizationId } from "@/lib/auth/helpers"
import { prisma } from "@/lib/db/prisma"
import { withRateLimit } from "@/lib/rate-limit/actions"

export type OnboardingAnswers = {
  agencyType: string
  teamSize: string
  mainUseCase: string
  currentTools: string[]
}

export type OnboardingResult =
  | { success: true; data: { projectId: string; clientId: string } }
  | { success: false; error: string }

const AGENCY_PROJECTS: Record<string, { project: string; client: string; tasks: string[] }> = {
  marketing: {
    project: "Client Marketing Campaign",
    client: "Sample Client",
    tasks: [
      "Define campaign goals and KPIs",
      "Research target audience",
      "Create content calendar",
      "Design campaign assets",
      "Launch campaign",
      "Monitor and optimize",
    ],
  },
  design: {
    project: "Brand Identity Project",
    client: "Sample Client",
    tasks: [
      "Discovery call and brief",
      "Mood board and inspiration",
      "Logo concept development",
      "Brand guidelines creation",
      "Final deliverables",
    ],
  },
  development: {
    project: "Website Redesign",
    client: "Sample Client",
    tasks: [
      "Requirements gathering",
      "Wireframing",
      "UI/UX design",
      "Frontend development",
      "Backend integration",
      "Testing and QA",
      "Launch",
    ],
  },
  content: {
    project: "Content Strategy Project",
    client: "Sample Client",
    tasks: [
      "Content audit",
      "Strategy development",
      "Content creation",
      "Review and editing",
      "Publishing and distribution",
    ],
  },
  general: {
    project: "First Project",
    client: "Sample Client",
    tasks: [
      "Project kickoff",
      "Planning",
      "Execution",
      "Review",
      "Delivery",
    ],
  },
}

export async function completeOnboarding(
  answers: OnboardingAnswers
): Promise<OnboardingResult> {
  const result = await withRateLimit("create", async () => {
    const userId = await getAuthenticatedUserId()
    const organizationId = await getOrganizationId()

    const template = AGENCY_PROJECTS[answers.agencyType] || AGENCY_PROJECTS.general

    const client = await prisma.client.create({
      data: {
        name: template.client,
        company: `${answers.agencyType} Client`,
        userId,
        organizationId,
      },
    })

    const project = await prisma.project.create({
      data: {
        name: template.project,
        description: `A sample ${answers.agencyType} project to get you started`,
        clientId: client.id,
        userId,
        organizationId,
      },
    })

    for (const taskTitle of template.tasks) {
      await prisma.task.create({
        data: {
          title: taskTitle,
          status: "TODO",
          priority: "MEDIUM",
          projectId: project.id,
          userId,
          organizationId,
        },
      })
    }

    await prisma.note.create({
      data: {
        title: "Welcome to ContextOS",
        content: `This is your AI-native workspace for ${answers.agencyType} agencies.

Your workspace has been set up with:
- A sample client: ${template.client}
- A sample project: ${template.project}
- ${template.tasks.length} starter tasks

Try these AI features:
1. Go to your project and click "AI Task Breakdown" to generate tasks
2. Open any note and click "AI Summarize" to get a summary
3. Check the "AI Insights" widget on your dashboard

Your AI assistant understands your workspace context and can help you work faster.`,
        projectId: project.id,
        userId,
        organizationId,
      },
    })

    return { success: true as const, data: { projectId: project.id, clientId: client.id } }
  })

  if (result.success) {
    return result.data as OnboardingResult
  }
  return { success: false, error: result.error }
}

export async function getOnboardingStatus(): Promise<{ completed: boolean }> {
  try {
    const userId = await getAuthenticatedUserId()

    const membership = await prisma.membership.findFirst({
      where: { userId },
      select: {
        organization: {
          select: {
            projects: { select: { id: true }, take: 1 },
          },
        },
      },
    })

    const hasProjects = (membership?.organization?.projects?.length ?? 0) > 0

    return { completed: !!hasProjects }
  } catch {
    return { completed: false }
  }
}
