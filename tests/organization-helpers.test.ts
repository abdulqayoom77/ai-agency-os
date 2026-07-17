import { describe, it, expect, beforeAll, afterAll, vi } from "vitest"
import { PrismaClient } from "../src/generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

// Mock the auth function
vi.mock("../src/lib/auth/auth", () => ({
  auth: vi.fn(),
}))

function createTestPrismaClient() {
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  })
  return new PrismaClient({ adapter })
}

const prisma = createTestPrismaClient()

describe("Organization Auth Helpers", () => {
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

    // Create test user
    const user = await prisma.user.create({
      data: {
        name: "Helper Test User",
        email: `helper-test-${Date.now()}@example.com`,
        password: "hashedpassword",
      },
    })
    testUserId = user.id

    // Create test organization
    const org = await prisma.organization.create({
      data: {
        name: "Helper Test Organization",
        slug: `helper-test-org-${Date.now()}`,
        memberships: {
          create: {
            userId: user.id,
            role: "OWNER",
          },
        },
      },
    })
    testOrgId = org.id
  })

  afterAll(async () => {
    // Cleanup
    await prisma.membership.deleteMany({ where: { userId: testUserId } })
    await prisma.organization.deleteMany({ where: { id: testOrgId } })
    await prisma.user.delete({ where: { id: testUserId } })
    await prisma.$disconnect()
  })

  it("getOrganizationIdForUser should return organizationId for valid user", async () => {
    const { getOrganizationIdForUser } = await import("../src/lib/auth/helpers")
    const organizationId = await getOrganizationIdForUser(testUserId)
    expect(organizationId).toBe(testOrgId)
  })

  it("getOrganizationIdForUser should throw for user without organization", async () => {
    const { getOrganizationIdForUser } = await import("../src/lib/auth/helpers")
    const userWithoutOrg = await prisma.user.create({
      data: {
        name: "No Org User",
        email: `no-org-${Date.now()}@example.com`,
        password: "hashedpassword",
      },
    })

    await expect(getOrganizationIdForUser(userWithoutOrg.id)).rejects.toThrow(
      "No organization found for user"
    )

    // Cleanup
    await prisma.user.delete({ where: { id: userWithoutOrg.id } })
  })

  it("getOrganizationId should return organizationId for authenticated user", async () => {
    const { auth } = await import("../src/lib/auth/auth")
    vi.mocked(auth).mockResolvedValue({
      user: { id: testUserId },
    } as any)

    const { getOrganizationId } = await import("../src/lib/auth/helpers")
    const organizationId = await getOrganizationId()
    expect(organizationId).toBe(testOrgId)
  })

  it("getOrganizationId should throw for unauthorized user", async () => {
    const { auth } = await import("../src/lib/auth/auth")
    vi.mocked(auth).mockResolvedValue(null)

    const { getOrganizationId } = await import("../src/lib/auth/helpers")
    await expect(getOrganizationId()).rejects.toThrow("Unauthorized")
  })
})
