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

describe("AI Drafting Actions", () => {
  let testUserId: string
  let testOrgId: string
  let testProjectId: string
  let testClientId: string

  beforeAll(async () => {
    const org = await prisma.organization.create({
      data: {
        name: "Drafting Test Org",
        slug: `drafting-test-${Date.now()}`,
      },
    })
    testOrgId = org.id

    const user = await prisma.user.create({
      data: {
        name: "Drafting Test User",
        email: `drafting-test-${Date.now()}@example.com`,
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

    const client = await prisma.client.create({
      data: {
        name: "Acme Corp",
        company: "Acme Corporation",
        email: "contact@acme.com",
        userId: user.id,
        organizationId: org.id,
      },
    })
    testClientId = client.id

    const project = await prisma.project.create({
      data: {
        name: "Drafting Test Project",
        description: "A test project for drafting workflows",
        clientId: client.id,
        userId: user.id,
        organizationId: org.id,
      },
    })
    testProjectId = project.id
  })

  afterAll(async () => {
    await prisma.note.deleteMany({ where: { userId: testUserId, organizationId: testOrgId } })
    await prisma.task.deleteMany({ where: { projectId: testProjectId } })
    await prisma.project.deleteMany({ where: { id: testProjectId } })
    await prisma.client.deleteMany({ where: { id: testClientId } })
    await prisma.membership.deleteMany({ where: { userId: testUserId, organizationId: testOrgId } })
    await prisma.organization.deleteMany({ where: { id: testOrgId } })
    await prisma.user.deleteMany({ where: { id: testUserId } })
  })

  it("should get context for project drafting", async () => {
    const { getContextForDrafting } = await import("../src/lib/ai/actions/drafting")

    const context = await getContextForDrafting("project", testProjectId)

    expect(context).not.toBeNull()
    expect(context?.title).toBe("Drafting Test Project")
    expect(context?.description).toBe("A test project for drafting workflows")
    expect(context?.client).toBeDefined()
    expect(context?.client?.name).toBe("Acme Corp")
    expect(Array.isArray(context?.tasks)).toBe(true)
  })

  it("should get context for client drafting", async () => {
    const { getContextForDrafting } = await import("../src/lib/ai/actions/drafting")

    const context = await getContextForDrafting("client", testClientId)

    expect(context).not.toBeNull()
    expect(context?.title).toBe("Acme Corp")
    expect(context?.client?.name).toBe("Acme Corp")
    expect(context?.client?.company).toBe("Acme Corporation")
    expect(context?.client?.email).toBe("contact@acme.com")
  })

  it("should return null for non-existent project", async () => {
    const { getContextForDrafting } = await import("../src/lib/ai/actions/drafting")

    const context = await getContextForDrafting("project", "non-existent")
    expect(context).toBeNull()
  })

  it("should return null for non-existent client", async () => {
    const { getContextForDrafting } = await import("../src/lib/ai/actions/drafting")

    const context = await getContextForDrafting("client", "non-existent")
    expect(context).toBeNull()
  })

  it("should save draft as note for project", async () => {
    const { saveDraft } = await import("../src/lib/ai/actions/drafting")

    const result = await saveDraft(
      "project",
      testProjectId,
      "Email draft content here",
      "Client Follow-up Email"
    )

    expect(result.success).toBe(true)
    if (result.success) {
      const note = await prisma.note.findUnique({ where: { id: result.data.noteId } })
      expect(note?.title).toBe("Client Follow-up Email")
      expect(note?.content).toBe("Email draft content here")
      expect(note?.projectId).toBe(testProjectId)
    }
  })

  it("should save draft as note for client", async () => {
    const { saveDraft } = await import("../src/lib/ai/actions/drafting")

    const result = await saveDraft(
      "client",
      testClientId,
      "Proposal draft content",
      "Q4 Proposal"
    )

    expect(result.success).toBe(true)
    if (result.success) {
      const note = await prisma.note.findUnique({ where: { id: result.data.noteId } })
      expect(note?.title).toBe("Q4 Proposal")
      expect(note?.content).toBe("Proposal draft content")
    }
  })

  it("should fail for non-existent project target", async () => {
    const { saveDraft } = await import("../src/lib/ai/actions/drafting")

    const result = await saveDraft("project", "non-existent", "draft", "title")
    expect(result.success).toBe(false)
  })

  it("should fail for non-existent client target", async () => {
    const { saveDraft } = await import("../src/lib/ai/actions/drafting")

    const result = await saveDraft("client", "non-existent", "draft", "title")
    expect(result.success).toBe(false)
  })
})
