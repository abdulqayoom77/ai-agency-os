import { describe, it, expect, beforeAll, afterAll } from "vitest"
import { PrismaClient } from "../src/generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

function createTestPrismaClient() {
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  })
  return new PrismaClient({ adapter })
}

const prisma = createTestPrismaClient()

describe("Organization Schema", () => {
  let testUserId: string
  let testOrgId: string

  beforeAll(async () => {
    // Clean up test data
    await prisma.promptExecution.deleteMany()
    await prisma.promptTemplate.deleteMany()
    await prisma.file.deleteMany()
    await prisma.knowledgeBase.deleteMany()
    await prisma.projectKnowledgeBase.deleteMany()
    await prisma.note.deleteMany()
    await prisma.task.deleteMany()
    await prisma.project.deleteMany()
    await prisma.client.deleteMany()
    await prisma.membership.deleteMany()
    await prisma.organization.deleteMany()
    await prisma.user.deleteMany()
  })

  afterAll(async () => {
    await prisma.$disconnect()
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
    // Create user
    const user = await prisma.user.create({
      data: {
        name: "Test User",
        email: `test-org-${Date.now()}@example.com`,
        password: "hashedpassword",
      },
    })
    testUserId = user.id

    // Create organization with membership
    const slug = `test-org-${Date.now()}`
    const org = await prisma.organization.create({
      data: {
        name: "Test Organization",
        slug,
        memberships: {
          create: {
            userId: user.id,
            role: "OWNER",
          },
        },
      },
    })
    testOrgId = org.id

    // Verify organization was created
    expect(org).toBeDefined()
    expect(org.name).toBe("Test Organization")
    expect(org.slug).toBe(slug)

    // Verify membership was created
    const membership = await prisma.membership.findFirst({
      where: { userId: user.id, organizationId: org.id },
    })
    expect(membership).toBeDefined()
    expect(membership?.role).toBe("OWNER")
  })

  it("should create client with organizationId", async () => {
    const client = await prisma.client.create({
      data: {
        name: "Test Client",
        email: "client@test.com",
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
        name: "Test Project",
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
        title: "Test Task",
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
        title: "Test Note",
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
        title: "Test KB Article",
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
        name: "test.txt",
        url: "https://example.com/test.txt",
        publicId: "test-123",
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
        name: "Test Template",
        content: "Test prompt content",
        userId: testUserId,
        organizationId: testOrgId,
      },
    })

    expect(template).toBeDefined()
    expect(template.organizationId).toBe(testOrgId)
  })

  it("should scope queries by organizationId", async () => {
    // Create a second organization
    const org2 = await prisma.organization.create({
      data: {
        name: "Second Organization",
        slug: `second-org-${Date.now()}`,
        memberships: {
          create: {
            userId: testUserId,
            role: "MEMBER",
          },
        },
      },
    })

    // Create client in second organization
    await prisma.client.create({
      data: {
        name: "Second Client",
        email: "second@test.com",
        userId: testUserId,
        organizationId: org2.id,
      },
    })

    // Query clients for first organization
    const org1Clients = await prisma.client.findMany({
      where: { organizationId: testOrgId },
    })

    // Query clients for second organization
    const org2Clients = await prisma.client.findMany({
      where: { organizationId: org2.id },
    })

    // Verify isolation
    expect(org1Clients.length).toBe(1)
    expect(org1Clients[0].name).toBe("Test Client")

    expect(org2Clients.length).toBe(1)
    expect(org2Clients[0].name).toBe("Second Client")

    // Cleanup
    await prisma.client.deleteMany({ where: { organizationId: org2.id } })
    await prisma.membership.deleteMany({ where: { organizationId: org2.id } })
    await prisma.organization.delete({ where: { id: org2.id } })
  })

  it("should enforce unique slug on Organization", async () => {
    const slug = `unique-slug-${Date.now()}`

    await prisma.organization.create({
      data: {
        name: "First Org",
        slug,
      },
    })

    await expect(
      prisma.organization.create({
        data: {
          name: "Second Org",
          slug,
        },
      })
    ).rejects.toThrow()

    // Cleanup
    await prisma.organization.deleteMany({ where: { slug } })
  })

  it("should enforce unique membership per user per organization", async () => {
    const org = await prisma.organization.create({
      data: {
        name: "Membership Test Org",
        slug: `membership-test-${Date.now()}`,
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

    // Cleanup
    await prisma.membership.deleteMany({ where: { organizationId: org.id } })
    await prisma.organization.delete({ where: { id: org.id } })
  })
})
