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

describe("AI Summarization Actions", () => {
  let testUserId: string
  let testOrgId: string
  let testProjectId: string
  let testNoteId: string

  beforeAll(async () => {
    const org = await prisma.organization.create({
      data: {
        name: "Summarize Test Org",
        slug: `summarize-test-${Date.now()}`,
      },
    })
    testOrgId = org.id

    const user = await prisma.user.create({
      data: {
        name: "Summarize Test User",
        email: `summarize-test-${Date.now()}@example.com`,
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

    const project = await prisma.project.create({
      data: {
        name: "Summarize Test Project",
        description: "A test project for summarization",
        userId: user.id,
        organizationId: org.id,
      },
    })
    testProjectId = project.id

    const note = await prisma.note.create({
      data: {
        title: "Meeting Notes",
        content: "Discussed project timeline and deliverables. Key decisions made.",
        projectId: project.id,
        userId: user.id,
        organizationId: org.id,
      },
    })
    testNoteId = note.id
  })

  afterAll(async () => {
    await prisma.note.deleteMany({ where: { projectId: testProjectId } })
    await prisma.task.deleteMany({ where: { projectId: testProjectId } })
    await prisma.project.deleteMany({ where: { id: testProjectId } })
    await prisma.membership.deleteMany({ where: { userId: testUserId, organizationId: testOrgId } })
    await prisma.organization.deleteMany({ where: { id: testOrgId } })
    await prisma.user.deleteMany({ where: { id: testUserId } })
  })

  it("should get context for note summarization", async () => {
    const { getContextForSummarization } = await import("../src/lib/ai/actions/summarization")

    const context = await getContextForSummarization("note", testNoteId)

    expect(context).not.toBeNull()
    expect(context?.title).toBe("Meeting Notes")
    expect(context?.content).toContain("Discussed project timeline")
  })

  it("should get context for project summarization", async () => {
    const { getContextForSummarization } = await import("../src/lib/ai/actions/summarization")

    const context = await getContextForSummarization("project", testProjectId)

    expect(context).not.toBeNull()
    expect(context?.title).toBe("Summarize Test Project")
    expect(context?.content).toContain("test project for summarization")
    expect(Array.isArray(context?.tasks)).toBe(true)
    expect(Array.isArray(context?.notes)).toBe(true)
  })

  it("should return null for non-existent note", async () => {
    const { getContextForSummarization } = await import("../src/lib/ai/actions/summarization")

    const context = await getContextForSummarization("note", "non-existent")
    expect(context).toBeNull()
  })

  it("should return null for non-existent project", async () => {
    const { getContextForSummarization } = await import("../src/lib/ai/actions/summarization")

    const context = await getContextForSummarization("project", "non-existent")
    expect(context).toBeNull()
  })

  it("should save summary to existing note", async () => {
    const { saveSummary } = await import("../src/lib/ai/actions/summarization")

    const result = await saveSummary("note", testNoteId, "AI-generated summary content")

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.noteId).toBe(testNoteId)
    }

    const updatedNote = await prisma.note.findUnique({ where: { id: testNoteId } })
    expect(updatedNote?.content).toBe("AI-generated summary content")
  })

  it("should save summary as new note for project", async () => {
    const { saveSummary } = await import("../src/lib/ai/actions/summarization")

    const result = await saveSummary(
      "project",
      testProjectId,
      "Project summary content",
      "AI Project Summary"
    )

    expect(result.success).toBe(true)
    if (result.success) {
      const note = await prisma.note.findUnique({ where: { id: result.data.noteId } })
      expect(note?.title).toBe("AI Project Summary")
      expect(note?.content).toBe("Project summary content")
      expect(note?.projectId).toBe(testProjectId)
    }
  })

  it("should fail for non-existent note target", async () => {
    const { saveSummary } = await import("../src/lib/ai/actions/summarization")

    const result = await saveSummary("note", "non-existent", "summary")
    expect(result.success).toBe(false)
  })

  it("should fail for non-existent project target", async () => {
    const { saveSummary } = await import("../src/lib/ai/actions/summarization")

    const result = await saveSummary("project", "non-existent", "summary")
    expect(result.success).toBe(false)
  })
})
