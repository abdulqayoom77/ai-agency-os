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

describe("Settings Actions", () => {
  let testUserId: string
  let testOrgId: string

  beforeAll(async () => {
    const org = await prisma.organization.create({
      data: {
        name: "Settings Test Org",
        slug: `settings-test-${Date.now()}`,
      },
    })
    testOrgId = org.id

    const user = await prisma.user.create({
      data: {
        name: "Settings Test User",
        email: `settings-test-${Date.now()}@example.com`,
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
    await prisma.membership.deleteMany({ where: { userId: testUserId, organizationId: testOrgId } })
    await prisma.organization.deleteMany({ where: { id: testOrgId } })
    await prisma.user.deleteMany({ where: { id: testUserId } })
  })

  it("should get user settings", async () => {
    const { getUserSettings } = await import("../src/lib/ai/actions/settings")

    const settings = await getUserSettings()

    expect(settings).not.toBeNull()
    expect(settings?.profile.name).toBe("Settings Test User")
    expect(settings?.organization.name).toBe("Settings Test Org")
    expect(settings?.membership.role).toBe("OWNER")
  })

  it("should update profile name", async () => {
    const { updateProfile } = await import("../src/lib/ai/actions/settings")

    const result = await updateProfile("Updated Name")

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.name).toBe("Updated Name")
    }

    const user = await prisma.user.findUnique({ where: { id: testUserId } })
    expect(user?.name).toBe("Updated Name")
  })

  it("should fail to update profile with empty name", async () => {
    const { updateProfile } = await import("../src/lib/ai/actions/settings")

    const result = await updateProfile("")
    expect(result.success).toBe(false)
  })

  it("should update organization name", async () => {
    const { updateOrganization } = await import("../src/lib/ai/actions/settings")

    const result = await updateOrganization("Updated Org Name")

    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.name).toBe("Updated Org Name")
    }

    const org = await prisma.organization.findUnique({ where: { id: testOrgId } })
    expect(org?.name).toBe("Updated Org Name")
  })

  it("should fail to update organization with empty name", async () => {
    const { updateOrganization } = await import("../src/lib/ai/actions/settings")

    const result = await updateOrganization("")
    expect(result.success).toBe(false)
  })

  it("should trim whitespace from names", async () => {
    const { updateProfile, updateOrganization } = await import("../src/lib/ai/actions/settings")

    const profileResult = await updateProfile("  Trimmed Name  ")
    expect(profileResult.success).toBe(true)
    if (profileResult.success) {
      expect(profileResult.data.name).toBe("Trimmed Name")
    }

    const orgResult = await updateOrganization("  Trimmed Org  ")
    expect(orgResult.success).toBe(true)
    if (orgResult.success) {
      expect(orgResult.data.name).toBe("Trimmed Org")
    }
  })
})
