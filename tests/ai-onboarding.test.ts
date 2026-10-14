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

describe("Onboarding Actions", () => {
  let testUserId: string
  let testOrgId: string

  beforeAll(async () => {
    const org = await prisma.organization.create({
      data: {
        name: "Onboarding Test Org",
        slug: `onboarding-test-${Date.now()}`,
      },
    })
    testOrgId = org.id

    const user = await prisma.user.create({
      data: {
        name: "Onboarding Test User",
        email: `onboarding-test-${Date.now()}@example.com`,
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

    vi.mocked(getAuthenticatedUserId).mockResolvedValue(testUserId)
    vi.mocked(getOrganizationId).mockResolvedValue(testOrgId)
  })

  afterAll(async () => {
    const membership = await prisma.membership.findFirst({
      where: { userId: testUserId, organizationId: testOrgId },
    })

    if (membership) {
      const projects = await prisma.project.findMany({
        where: { organizationId: testOrgId },
        select: { id: true },
      })

      for (const project of projects) {
        await prisma.note.deleteMany({ where: { projectId: project.id } })
        await prisma.task.deleteMany({ where: { projectId: project.id } })
      }

      await prisma.project.deleteMany({ where: { organizationId: testOrgId } })
      await prisma.client.deleteMany({ where: { organizationId: testOrgId } })
      await prisma.membership.deleteMany({ where: { userId: testUserId, organizationId: testOrgId } })
      await prisma.organization.deleteMany({ where: { id: testOrgId } })
      await prisma.user.deleteMany({ where: { id: testUserId } })
    }
  })

  it("should complete onboarding for marketing agency", async () => {
    const { completeOnboarding } = await import("../src/lib/ai/actions/onboarding")

    const result = await completeOnboarding({
      agencyType: "marketing",
      teamSize: "solo",
      mainUseCase: "project-management",
      currentTools: ["Notion", "ChatGPT"],
    })

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.projectId).toBeDefined()
      expect(result.data.clientId).toBeDefined()
    }
  })

  it("should create sample client", async () => {
    const clients = await prisma.client.findMany({
      where: { organizationId: testOrgId, deletedAt: null },
    })

    expect(clients.length).toBeGreaterThanOrEqual(1)
    expect(clients.some((c) => c.name === "Sample Client")).toBe(true)
  })

  it("should create sample project", async () => {
    const projects = await prisma.project.findMany({
      where: { organizationId: testOrgId, deletedAt: null },
    })

    expect(projects.length).toBeGreaterThanOrEqual(1)
    expect(
      projects.some((p) => p.name === "Client Marketing Campaign")
    ).toBe(true)
  })

  it("should create sample tasks", async () => {
    const projects = await prisma.project.findMany({
      where: { organizationId: testOrgId, deletedAt: null },
      select: { id: true },
    })

    const tasks = await prisma.task.findMany({
      where: { projectId: { in: projects.map((p) => p.id) } },
    })

    expect(tasks.length).toBeGreaterThanOrEqual(5)
  })

  it("should create welcome note", async () => {
    const notes = await prisma.note.findMany({
      where: { organizationId: testOrgId, deletedAt: null },
    })

    expect(notes.some((n) => n.title === "Welcome to ContextOS")).toBe(true)
  })

  it("should check onboarding status", async () => {
    const { getOnboardingStatus } = await import("../src/lib/ai/actions/onboarding")

    const status = await getOnboardingStatus()
    expect(status.completed).toBe(true)
  })
})
