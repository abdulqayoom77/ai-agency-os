import { describe, it, expect, vi, beforeAll, afterAll } from "vitest"

vi.mock("../src/lib/auth/auth", () => ({
  auth: vi.fn(),
  signIn: vi.fn(),
  signOut: vi.fn(),
  handlers: {},
}))

import { auth } from "../src/lib/auth/auth"
import { prisma } from "../src/lib/db/prisma"
import type { PrismaClient } from "../src/generated/prisma/client"
import {
  DEMO_EMAIL,
  DEMO_MESSAGE,
  DEMO_ORG_SLUG,
  isDemoEmail,
} from "../src/lib/demo/constants"
import { ensureDemoData, seedDemoData } from "../src/lib/demo/seed"

const mockedAuth = vi.mocked(auth) as unknown as {
  mockResolvedValue: (value: unknown) => void
}

const db = prisma as unknown as PrismaClient

function asDemo() {
  mockedAuth.mockResolvedValue({ user: { id: "demo", email: DEMO_EMAIL } })
}
function asNobody() {
  mockedAuth.mockResolvedValue(null)
}
function asRealUser() {
  mockedAuth.mockResolvedValue({ user: { id: "real", email: "someone@example.com" } })
}

describe("isDemoEmail", () => {
  it("matches only the reserved demo address", () => {
    expect(isDemoEmail(DEMO_EMAIL)).toBe(true)
    expect(isDemoEmail(`  ${DEMO_EMAIL.toUpperCase()} `)).toBe(true)
    expect(isDemoEmail("someone@example.com")).toBe(false)
    expect(isDemoEmail(null)).toBe(false)
    expect(isDemoEmail(undefined)).toBe(false)
  })
})

describe("demo workspace seed", () => {
  beforeAll(async () => {
    asNobody()
    await seedDemoData(db)
  }, 120000)

  it("creates a populated, internally consistent workspace", async () => {
    const org = await prisma.organization.findUnique({ where: { slug: DEMO_ORG_SLUG } })
    expect(org).not.toBeNull()
    const organizationId = org!.id

    const [clients, projects, tasks, notes, kb, templates] = await Promise.all([
      prisma.client.count({ where: { organizationId } }),
      prisma.project.count({ where: { organizationId } }),
      prisma.task.count({ where: { organizationId } }),
      prisma.note.count({ where: { organizationId } }),
      prisma.knowledgeBase.count({ where: { organizationId } }),
      prisma.promptTemplate.count({ where: { organizationId } }),
    ])
    expect(clients).toBeGreaterThanOrEqual(6)
    expect(projects).toBeGreaterThanOrEqual(8)
    expect(tasks).toBeGreaterThanOrEqual(40)
    expect(notes).toBeGreaterThanOrEqual(8)
    expect(kb).toBeGreaterThanOrEqual(5)
    expect(templates).toBeGreaterThanOrEqual(5)

    const user = await prisma.user.findUnique({ where: { email: DEMO_EMAIL } })
    expect(user?.password).toBeNull()
    expect(user?.emailVerified).not.toBeNull()
    const membership = await prisma.membership.findFirst({ where: { userId: user!.id, organizationId } })
    expect(membership).not.toBeNull()
  }, 60000)

  it("includes overdue and upcoming work so the dashboard has something to show", async () => {
    const org = await prisma.organization.findUnique({ where: { slug: DEMO_ORG_SLUG } })
    const overdue = await prisma.task.count({
      where: { organizationId: org!.id, status: { not: "DONE" }, dueDate: { lt: new Date() } },
    })
    const upcoming = await prisma.task.count({
      where: { organizationId: org!.id, status: { not: "DONE" }, dueDate: { gt: new Date() } },
    })
    expect(overdue).toBeGreaterThan(0)
    expect(upcoming).toBeGreaterThan(0)
  }, 60000)

  it("is idempotent: re-seeding replaces rather than duplicates", async () => {
    const org = await prisma.organization.findUnique({ where: { slug: DEMO_ORG_SLUG } })
    const before = await prisma.task.count({ where: { organizationId: org!.id } })
    await seedDemoData(db)
    const after = await prisma.task.count({ where: { organizationId: org!.id } })
    expect(after).toBe(before)
  }, 120000)

  it("ensureDemoData leaves a fresh workspace alone", async () => {
    const org = await prisma.organization.findUnique({ where: { slug: DEMO_ORG_SLUG } })
    const firstTask = await prisma.task.findFirst({ where: { organizationId: org!.id }, orderBy: { id: "asc" } })
    await ensureDemoData(db)
    const again = await prisma.task.findFirst({ where: { organizationId: org!.id }, orderBy: { id: "asc" } })
    expect(again?.createdAt.getTime()).toBe(firstTask?.createdAt.getTime())
  }, 60000)
})

describe("read-only guard on the Prisma client", () => {
  afterAll(() => asNobody())

  it("blocks every kind of write for the demo account", async () => {
    asDemo()
    const org = await prisma.organization.findUnique({ where: { slug: DEMO_ORG_SLUG } })
    const user = await prisma.user.findUnique({ where: { email: DEMO_EMAIL } })

    await expect(
      prisma.client.create({
        data: { name: "Nope", userId: user!.id, organizationId: org!.id },
      })
    ).rejects.toThrow(DEMO_MESSAGE)
    await expect(prisma.task.updateMany({ where: { organizationId: org!.id }, data: { title: "x" } })).rejects.toThrow(DEMO_MESSAGE)
    await expect(prisma.task.deleteMany({ where: { organizationId: org!.id } })).rejects.toThrow(DEMO_MESSAGE)
    await expect(prisma.user.update({ where: { email: DEMO_EMAIL }, data: { name: "Hacked" } })).rejects.toThrow(DEMO_MESSAGE)
    await expect(prisma.user.delete({ where: { email: DEMO_EMAIL } })).rejects.toThrow(DEMO_MESSAGE)
  }, 60000)

  it("still allows reads and rate-limit bookkeeping for the demo account", async () => {
    asDemo()
    const org = await prisma.organization.findUnique({ where: { slug: DEMO_ORG_SLUG } })
    expect(org).not.toBeNull()
    expect(await prisma.task.count({ where: { organizationId: org!.id } })).toBeGreaterThan(0)

    const windowStart = new Date()
    await expect(
      prisma.rateLimit.create({
        data: { key: `test:demo:${Date.now()}`, count: 1, windowStart, expiresAt: new Date(Date.now() + 1000) },
      })
    ).resolves.toBeTruthy()
    await prisma.rateLimit.deleteMany({ where: { key: { startsWith: "test:demo:" } } }).catch(() => {})
  }, 60000)

  it("does not affect real users or sessionless code", async () => {
    const email = `guard-${Date.now()}@example.com`
    for (const who of [asRealUser, asNobody]) {
      who()
      const created = await prisma.user.create({ data: { email: `${who.name}-${email}` } })
      expect(created.id).toBeTruthy()
      await prisma.user.delete({ where: { id: created.id } })
    }
  }, 60000)

  it("data seeded for the demo is still intact after the blocked write attempts", async () => {
    const user = await prisma.user.findUnique({ where: { email: DEMO_EMAIL } })
    expect(user?.name).not.toBe("Hacked")
  })
})
