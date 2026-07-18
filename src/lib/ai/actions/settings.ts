"use server"

import { getAuthenticatedUserId, getOrganizationId } from "@/lib/auth/helpers"
import { prisma } from "@/lib/db/prisma"
import { withRateLimit } from "@/lib/rate-limit/actions"

export type UserProfile = {
  id: string
  name: string
  email: string
  createdAt: string
}

export type OrganizationSettings = {
  id: string
  name: string
  slug: string
  createdAt: string
}

export type UserSettings = {
  profile: UserProfile
  organization: OrganizationSettings
  membership: {
    role: string
    joinedAt: string
  }
}

export type UpdateProfileResult =
  | { success: true; data: { name: string } }
  | { success: false; error: string }

export type UpdateOrganizationResult =
  | { success: true; data: { name: string } }
  | { success: false; error: string }

export async function getUserSettings(): Promise<UserSettings | null> {
  try {
    const userId = await getAuthenticatedUserId()
    const organizationId = await getOrganizationId()

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    })

    if (!user) return null

    const organization = await prisma.organization.findUnique({
      where: { id: organizationId },
      select: {
        id: true,
        name: true,
        slug: true,
        createdAt: true,
      },
    })

    if (!organization) return null

    const membership = await prisma.membership.findFirst({
      where: { userId, organizationId },
      select: {
        role: true,
        createdAt: true,
      },
    })

    if (!membership) return null

    return {
      profile: {
        id: user.id,
        name: user.name || "",
        email: user.email || "",
        createdAt: user.createdAt.toISOString(),
      },
      organization: {
        ...organization,
        createdAt: organization.createdAt.toISOString(),
      },
      membership: {
        role: membership.role,
        joinedAt: membership.createdAt.toISOString(),
      },
    }
  } catch {
    return null
  }
}

export async function updateProfile(
  name: string
): Promise<UpdateProfileResult> {
  const result = await withRateLimit("update", async () => {
    const userId = await getAuthenticatedUserId()

    if (!name || name.trim().length === 0) {
      return { success: false as const, error: "Name is required" }
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { name: name.trim() },
    })

    return { success: true as const, data: { name: updatedUser.name || "" } }
  })

  if (result.success) {
    return result.data as UpdateProfileResult
  }
  return { success: false, error: result.error }
}

export async function updateOrganization(
  name: string
): Promise<UpdateOrganizationResult> {
  const result = await withRateLimit("update", async () => {
    const organizationId = await getOrganizationId()

    if (!name || name.trim().length === 0) {
      return { success: false as const, error: "Organization name is required" }
    }

    const updatedOrg = await prisma.organization.update({
      where: { id: organizationId },
      data: { name: name.trim() },
    })

    return { success: true as const, data: { name: updatedOrg.name } }
  })

  if (result.success) {
    return result.data as UpdateOrganizationResult
  }
  return { success: false, error: result.error }
}
