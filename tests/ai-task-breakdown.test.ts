import { describe, it, expect, vi, beforeAll, afterAll } from "vitest"
import { prisma } from "../src/lib/db/prisma"
import { getAuthenticatedUserId, getOrganizationId } from "../src/lib/auth/helpers"

vi.mock("../src/lib/auth/helpers", () => ({
  getAuthenticatedUserId: vi.fn(),
  getOrganizationId: vi.fn(),
}))

vi.mock("../src/lib/rate-limit/actions", () => ({
  withRateLimit: vi.fn(async (_action: string, fn: () => Promise<unknown>) => {
    try {
      const data = await fn()
      return { success: true, data }
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : String(error) }
    }
  }),
}))

describe("AI Task Breakdown Actions", () => {
  let testUserId: string
  let testOrgId: string
  let testProjectId: string

  beforeAll(async () => {
    let org = await prisma.organization.findFirst({
      where: { slug: "test-org-breakdown" },
    })
    if (!org) {
      org = await prisma.organization.create({
        data: {
          name: "Test Org Breakdown",
          slug: "test-org-breakdown",
        },
      })
    }
    testOrgId = org.id

    let user = await prisma.user.findFirst({
      where: { email: "breakdown-test@example.com" },
    })
    if (!user) {
      user = await prisma.user.create({
        data: {
          name: "Breakdown Test User",
          email: "breakdown-test@example.com",
          password: "hashedpassword",
        },
      })
    }
    testUserId = user.id

    const existingMembership = await prisma.membership.findFirst({
      where: { userId: user.id, organizationId: org.id },
    })
    if (!existingMembership) {
      await prisma.membership.create({
        data: {
          userId: user.id,
          organizationId: org.id,
          role: "OWNER",
        },
      })
    }

    vi.mocked(getAuthenticatedUserId).mockResolvedValue(testUserId)
    vi.mocked(getOrganizationId).mockResolvedValue(testOrgId)

    const project = await prisma.project.create({
      data: {
        name: "Test Project for Breakdown",
        userId: user.id,
        organizationId: org.id,
      },
    })
    testProjectId = project.id
  })

  afterAll(async () => {
    await prisma.task.deleteMany({ where: { projectId: testProjectId } })
    await prisma.project.deleteMany({ where: { id: testProjectId } })
    await prisma.membership.deleteMany({ where: { userId: testUserId, organizationId: testOrgId } })
    await prisma.organization.deleteMany({ where: { id: testOrgId } })
    await prisma.user.deleteMany({ where: { id: testUserId } })
    await prisma.$disconnect()
  })

  it("should save task breakdown to project", async () => {
    const { saveTaskBreakdown } = await import("../src/lib/ai/actions/task-breakdown")

    const breakdown = {
      milestones: [
        {
          name: "Milestone 1: Planning",
          tasks: [
            {
              title: "Research competitors",
              description: "Analyze top 5 competitors",
              priority: "HIGH" as const,
              estimatedEffort: "2 days",
              reasoning: "Understanding the market is essential",
            },
            {
              title: "Define requirements",
              priority: "MEDIUM" as const,
            },
          ],
        },
        {
          name: "Milestone 2: Design",
          tasks: [
            {
              title: "Create wireframes",
              priority: "HIGH" as const,
              estimatedEffort: "3 days",
            },
          ],
        },
      ],
    }

    const result = await saveTaskBreakdown(testProjectId, breakdown)

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.taskCount).toBe(3)
      expect(result.data.project_id).toBe(testProjectId)
    }
  })

  it("should fail for non-existent project", async () => {
    const { saveTaskBreakdown } = await import("../src/lib/ai/actions/task-breakdown")

    const result = await saveTaskBreakdown("non-existent-id", {
      milestones: [{ name: "M1", tasks: [{ title: "Task", priority: "MEDIUM" }] }],
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error).toBe("Project not found")
    }
  })

  it("should get context for breakdown", async () => {
    // First verify the project exists in the database
    const project = await prisma.project.findUnique({
      where: { id: testProjectId },
    })
    expect(project).not.toBeNull()
    expect(project?.name).toBe("Test Project for Breakdown")

    const { getContextForBreakdown } = await import("../src/lib/ai/actions/task-breakdown")
    const context = await getContextForBreakdown(testProjectId)

    expect(context).not.toBeNull()
    expect(context?.project.name).toBe("Test Project for Breakdown")
    expect(Array.isArray(context?.existingTasks)).toBe(true)
    expect(Array.isArray(context?.knowledgeBase)).toBe(true)
  })

  it("should return null for non-existent project context", async () => {
    const { getContextForBreakdown } = await import("../src/lib/ai/actions/task-breakdown")

    const context = await getContextForBreakdown("non-existent-id")
    expect(context).toBeNull()
  })
})
