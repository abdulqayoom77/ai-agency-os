import { describe, it, expect, vi, beforeAll, afterAll } from "vitest"
import { prisma } from "../src/lib/db/prisma"
import { getOrganizationId } from "../src/lib/auth/helpers"

vi.mock("../src/lib/auth/helpers", () => ({
  getAuthenticatedUserId: vi.fn(),
  getOrganizationId: vi.fn(),
}))

describe("Search Actions", () => {
  let testUserId: string
  let testOrgId: string
  let testProjectId: string
  let testClientId: string

  beforeAll(async () => {
    const org = await prisma.organization.create({
      data: {
        name: "Search Test Org",
        slug: `search-test-${Date.now()}`,
      },
    })
    testOrgId = org.id

    const user = await prisma.user.create({
      data: {
        name: "Search Test User",
        email: `search-test-${Date.now()}@example.com`,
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

    const client = await prisma.client.create({
      data: {
        name: "Search Corp",
        company: "Search Corporation",
        email: "info@searchcorp.com",
        userId: user.id,
        organizationId: org.id,
      },
    })
    testClientId = client.id

    const project = await prisma.project.create({
      data: {
        name: "Search Test Project",
        description: "A test project for search functionality",
        clientId: client.id,
        userId: user.id,
        organizationId: org.id,
      },
    })
    testProjectId = project.id

    await prisma.task.create({
      data: {
        title: "Searchable Task",
        description: "A task with searchable content",
        status: "TODO",
        priority: "MEDIUM",
        projectId: testProjectId,
        userId: user.id,
        organizationId: org.id,
      },
    })

    await prisma.note.create({
      data: {
        title: "Searchable Note",
        content: "Note content for search testing",
        projectId: testProjectId,
        userId: user.id,
        organizationId: org.id,
      },
    })

    await prisma.knowledgeBase.create({
      data: {
        title: "Searchable Article",
        content: "Knowledge base content for search testing",
        userId: user.id,
        organizationId: org.id,
      },
    })
  })

  afterAll(async () => {
    await prisma.knowledgeBase.deleteMany({ where: { organizationId: testOrgId } })
    await prisma.note.deleteMany({ where: { projectId: testProjectId } })
    await prisma.task.deleteMany({ where: { projectId: testProjectId } })
    await prisma.project.deleteMany({ where: { id: testProjectId } })
    await prisma.client.deleteMany({ where: { id: testClientId } })
    await prisma.membership.deleteMany({ where: { userId: testUserId, organizationId: testOrgId } })
    await prisma.organization.deleteMany({ where: { id: testOrgId } })
    await prisma.user.deleteMany({ where: { id: testUserId } })
  })

  it("should return empty array for empty query", async () => {
    const { searchWorkspace } = await import("../src/lib/ai/actions/search")

    const results = await searchWorkspace("")
    expect(results).toEqual([])
  })

  it("should search tasks", async () => {
    const { searchWorkspace } = await import("../src/lib/ai/actions/search")

    const results = await searchWorkspace("Searchable", { types: ["task"] })

    expect(results.length).toBeGreaterThanOrEqual(1)
    expect(results.some((r) => r.type === "task")).toBe(true)
  })

  it("should search projects", async () => {
    const { searchWorkspace } = await import("../src/lib/ai/actions/search")

    const results = await searchWorkspace("Search Test", { types: ["project"] })

    expect(results.length).toBeGreaterThanOrEqual(1)
    expect(results.some((r) => r.type === "project")).toBe(true)
  })

  it("should search clients", async () => {
    const { searchWorkspace } = await import("../src/lib/ai/actions/search")

    const results = await searchWorkspace("Search Corp", { types: ["client"] })

    expect(results.length).toBeGreaterThanOrEqual(1)
    expect(results.some((r) => r.type === "client")).toBe(true)
  })

  it("should search notes", async () => {
    const { searchWorkspace } = await import("../src/lib/ai/actions/search")

    const results = await searchWorkspace("Searchable Note", { types: ["note"] })

    expect(results.length).toBeGreaterThanOrEqual(1)
    expect(results.some((r) => r.type === "note")).toBe(true)
  })

  it("should search knowledge base", async () => {
    const { searchWorkspace } = await import("../src/lib/ai/actions/search")

    const results = await searchWorkspace("Searchable Article", { types: ["knowledge"] })

    expect(results.length).toBeGreaterThanOrEqual(1)
    expect(results.some((r) => r.type === "knowledge")).toBe(true)
  })

  it("should search across all entity types", async () => {
    const { searchWorkspace } = await import("../src/lib/ai/actions/search")

    const results = await searchWorkspace("Searchable")

    expect(results.length).toBeGreaterThanOrEqual(1)
  })

  it("should return empty array for no matches", async () => {
    const { searchWorkspace } = await import("../src/lib/ai/actions/search")

    const results = await searchWorkspace("xyznonexistent123")
    expect(results).toEqual([])
  })
})
