import { describe, it, expect, beforeAll, afterAll } from "vitest"
import { prisma } from "../src/lib/db/prisma"

describe("Organization Schema", () => {
  let testUserId: string
  let testOrgId: string
  let testSlug: string

  beforeAll(async () => {
    testSlug = `schema-test-${Date.now()}`
  })

  afterAll(async () => {
    if (testOrgId) {
      await prisma.task.deleteMany({ where: { organizationId: testOrgId } })
      await prisma.note.deleteMany({ where: { organizationId: testOrgId } })
      await prisma.project.deleteMany({ where: { organizationId: testOrgId } })
      await prisma.client.deleteMany({ where: { organizationId: testOrgId } })
      await prisma.membership.deleteMany({ where: { organizationId: testOrgId } })
      await prisma.organization.deleteMany({ where: { id: testOrgId } })
    }
    if (testUserId) {
      await prisma.user.deleteMany({ where: { id: testUserId } })
    }
  })

  it("should have Organization model", async () => {
    const orgCount = await prisma.organization.count()
    expect(orgCount).toBeGreaterThanOrEqual(0)
  })

  it("should have Membership model", async () => {
    const membershipCount = await prisma.membership.count()
    expect(membershipCount).toBeGreaterThanOrEqual(0)
  })

  it("should create a user with default organization", async () => {
    const user = await prisma.user.create({
      data: {
        name: "Schema Test User",
        email: `schema-test-${Date.now()}@example.com`,
        password: "hashedpassword",
      },
    })
    testUserId = user.id

    const org = await prisma.organization.create({
      data: {
        name: "Schema Test Organization",
        slug: testSlug,
        memberships: {
          create: {
            userId: user.id,
            role: "OWNER",
          },
        },
      },
    })
    testOrgId = org.id

    expect(org).toBeDefined()
    expect(org.name).toBe("Schema Test Organization")
    expect(org.slug).toBe(testSlug)

    const membership = await prisma.membership.findFirst({
      where: { userId: user.id, organizationId: org.id },
    })
    expect(membership).toBeDefined()
    expect(membership?.role).toBe("OWNER")
  })

  it("should create client with organizationId", async () => {
    const client = await prisma.client.create({
      data: {
        name: "Schema Test Client",
        email: `schema-client-${Date.now()}@test.com`,
        userId: testUserId,
        organizationId: testOrgId,
      },
    })

    expect(client).toBeDefined()
    expect(client.organizationId).toBe(testOrgId)
  })

  it("should create project with organizationId", async () => {
    const project = await prisma.project.create({
      data: {
        name: "Schema Test Project",
        userId: testUserId,
        organizationId: testOrgId,
      },
    })

    expect(project).toBeDefined()
    expect(project.organizationId).toBe(testOrgId)
  })

  it("should create task with organizationId", async () => {
    const project = await prisma.project.findFirst({
      where: { organizationId: testOrgId },
    })

    const task = await prisma.task.create({
      data: {
        title: "Schema Test Task",
        projectId: project!.id,
        userId: testUserId,
        organizationId: testOrgId,
      },
    })

    expect(task).toBeDefined()
    expect(task.organizationId).toBe(testOrgId)
  })

  it("should create note with organizationId", async () => {
    const project = await prisma.project.findFirst({
      where: { organizationId: testOrgId },
    })

    const note = await prisma.note.create({
      data: {
        title: "Schema Test Note",
        content: "Test content",
        projectId: project!.id,
        userId: testUserId,
        organizationId: testOrgId,
      },
    })

    expect(note).toBeDefined()
    expect(note.organizationId).toBe(testOrgId)
  })

  it("should create knowledge base item with organizationId", async () => {
    const kb = await prisma.knowledgeBase.create({
      data: {
        title: "Schema Test KB Article",
        content: "Test content",
        userId: testUserId,
        organizationId: testOrgId,
      },
    })

    expect(kb).toBeDefined()
    expect(kb.organizationId).toBe(testOrgId)
  })

  it("should create file with organizationId", async () => {
    const file = await prisma.file.create({
      data: {
        name: "schema-test.txt",
        url: "https://example.com/schema-test.txt",
        publicId: `schema-test-${Date.now()}`,
        type: "document",
        mimeType: "text/plain",
        size: 100,
        userId: testUserId,
        organizationId: testOrgId,
      },
    })

    expect(file).toBeDefined()
    expect(file.organizationId).toBe(testOrgId)
  })

  it("should create prompt template with organizationId", async () => {
    const template = await prisma.promptTemplate.create({
      data: {
        name: "Schema Test Template",
        content: "Test prompt content",
        userId: testUserId,
        organizationId: testOrgId,
      },
    })

    expect(template).toBeDefined()
    expect(template.organizationId).toBe(testOrgId)
  })

  it("should scope queries by organizationId", async () => {
    const org2Slug = `schema-test-2-${Date.now()}`
    const org2 = await prisma.organization.create({
      data: {
        name: "Second Organization",
        slug: org2Slug,
        memberships: {
          create: {
            userId: testUserId,
            role: "MEMBER",
          },
        },
      },
    })

    await prisma.client.create({
      data: {
        name: "Second Client",
        email: `schema-second-${Date.now()}@test.com`,
        userId: testUserId,
        organizationId: org2.id,
      },
    })

    const org1Clients = await prisma.client.findMany({
      where: { organizationId: testOrgId },
    })

    const org2Clients = await prisma.client.findMany({
      where: { organizationId: org2.id },
    })

    expect(org1Clients.length).toBeGreaterThanOrEqual(1)
    expect(org2Clients.length).toBe(1)
    expect(org2Clients[0].name).toBe("Second Client")

    await prisma.client.deleteMany({ where: { organizationId: org2.id } })
    await prisma.membership.deleteMany({ where: { organizationId: org2.id } })
    await prisma.organization.delete({ where: { id: org2.id } })
  })

  it("should enforce unique slug on Organization", async () => {
    const uniqueSlug = `unique-slug-${Date.now()}`

    await prisma.organization.create({
      data: {
        name: "First Org",
        slug: uniqueSlug,
      },
    })

    await expect(
      prisma.organization.create({
        data: {
          name: "Second Org",
          slug: uniqueSlug,
        },
      })
    ).rejects.toThrow()

    await prisma.organization.deleteMany({ where: { slug: uniqueSlug } })
  })

  it("should enforce unique membership per user per organization", async () => {
    const membershipSlug = `membership-test-${Date.now()}`
    const org = await prisma.organization.create({
      data: {
        name: "Membership Test Org",
        slug: membershipSlug,
      },
    })

    await prisma.membership.create({
      data: {
        userId: testUserId,
        organizationId: org.id,
        role: "MEMBER",
      },
    })

    await expect(
      prisma.membership.create({
        data: {
          userId: testUserId,
          organizationId: org.id,
          role: "VIEWER",
        },
      })
    ).rejects.toThrow()

    await prisma.membership.deleteMany({ where: { organizationId: org.id } })
    await prisma.organization.delete({ where: { id: org.id } })
  })
})
