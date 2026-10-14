import { describe, it, expect, vi, beforeAll, afterAll } from "vitest"
import { prisma } from "../src/lib/db/prisma"
import { getOrganizationId } from "../src/lib/auth/helpers"

vi.mock("../src/lib/auth/helpers", () => ({
  getAuthenticatedUserId: vi.fn(),
  getOrganizationId: vi.fn(),
}))

describe("AI Insights Actions", () => {
  let testUserId: string
  let testOrgId: string
  let testProjectId: string

  beforeAll(async () => {
    const org = await prisma.organization.create({
      data: {
        name: "Insights Test Org",
        slug: `insights-test-${Date.now()}`,
      },
    })
    testOrgId = org.id

    const user = await prisma.user.create({
      data: {
        name: "Insights Test User",
        email: `insights-test-${Date.now()}@example.com`,
        password: "hashedpassword",
      },
    })
    testUserId = user.id

    await prisma.membership.create({
      data: {
        userId: user.id,
        organizationId: org.id,
        role: "OWNER",
      },
    })

    vi.mocked(getOrganizationId).mockResolvedValue(testOrgId)

    const project = await prisma.project.create({
      data: {
        name: "Insights Test Project",
        description: "A test project for insights",
        userId: user.id,
        organizationId: org.id,
      },
    })
    testProjectId = project.id

    await prisma.task.create({
      data: {
        title: "Active Task",
        status: "IN_PROGRESS",
        priority: "HIGH",
        projectId: testProjectId,
        userId: user.id,
        organizationId: org.id,
      },
    })

    await prisma.task.create({
      data: {
        title: "Overdue Task",
        status: "TODO",
        priority: "URGENT",
        projectId: testProjectId,
        userId: user.id,
        organizationId: org.id,
        dueDate: new Date("2020-01-01"),
      },
    })

    await prisma.task.create({
      data: {
        title: "Done Task",
        status: "DONE",
        priority: "MEDIUM",
        projectId: testProjectId,
        userId: user.id,
        organizationId: org.id,
      },
    })

    await prisma.note.create({
      data: {
        title: "Test Note",
        content: "Test content",
        projectId: testProjectId,
        userId: user.id,
        organizationId: org.id,
      },
    })
  })

  afterAll(async () => {
    await prisma.note.deleteMany({ where: { projectId: testProjectId } })
    await prisma.task.deleteMany({ where: { projectId: testProjectId } })
    await prisma.project.deleteMany({ where: { id: testProjectId } })
    await prisma.membership.deleteMany({ where: { userId: testUserId, organizationId: testOrgId } })
    await prisma.organization.deleteMany({ where: { id: testOrgId } })
    await prisma.user.deleteMany({ where: { id: testUserId } })
  })

  it("should return workspace insights", async () => {
    const { getWorkspaceInsights } = await import("../src/lib/ai/actions/insights")

    const result = await getWorkspaceInsights()

    expect(result).not.toBeNull()
    expect(result?.tasks.total).toBeGreaterThanOrEqual(3)
    expect(result?.projects.total).toBeGreaterThanOrEqual(1)
    expect(result?.notes.total).toBeGreaterThanOrEqual(1)
  })

  it("should track overdue tasks", async () => {
    const { getWorkspaceInsights } = await import("../src/lib/ai/actions/insights")

    const result = await getWorkspaceInsights()

    expect(result).not.toBeNull()
    expect(result?.tasks.overdue).toBeGreaterThanOrEqual(1)
  })

  it("should track high priority tasks", async () => {
    const { getWorkspaceInsights } = await import("../src/lib/ai/actions/insights")

    const result = await getWorkspaceInsights()

    expect(result).not.toBeNull()
    expect(result?.tasks.highPriority).toBeGreaterThanOrEqual(2)
  })

  it("should generate insights array", async () => {
    const { getWorkspaceInsights } = await import("../src/lib/ai/actions/insights")

    const result = await getWorkspaceInsights()

    expect(result).not.toBeNull()
    expect(Array.isArray(result?.insights)).toBe(true)
    expect(result?.insights.length).toBeGreaterThan(0)
  })

  it("should include alert for overdue tasks", async () => {
    const { getWorkspaceInsights } = await import("../src/lib/ai/actions/insights")

    const result = await getWorkspaceInsights()

    expect(result).not.toBeNull()
    const overdueInsight = result?.insights.find((i) => i.type === "alert")
    expect(overdueInsight).toBeDefined()
    expect(overdueInsight?.title).toContain("overdue")
  })

  it("should return summary string", async () => {
    const { getWorkspaceInsights } = await import("../src/lib/ai/actions/insights")

    const result = await getWorkspaceInsights()

    expect(result).not.toBeNull()
    expect(typeof result?.summary).toBe("string")
    expect(result?.summary).toContain("tasks")
    expect(result?.summary).toContain("projects")
  })
})
