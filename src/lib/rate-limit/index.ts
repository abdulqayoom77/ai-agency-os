import { prisma } from "@/lib/db/prisma"

export type RateLimitConfig = {
  limit: number
  windowMs: number
}

export type RateLimitResult = {
  allowed: boolean
  remaining: number
  retryAfter: number
}

const AUTH_LIMITS: Record<string, RateLimitConfig> = {
  login: { limit: 5, windowMs: 15 * 60 * 1000 },
  register: { limit: 3, windowMs: 60 * 60 * 1000 },
  "forgot-password": { limit: 3, windowMs: 15 * 60 * 1000 },
  "reset-password": { limit: 5, windowMs: 15 * 60 * 1000 },
  "verify-email-resend": { limit: 3, windowMs: 15 * 60 * 1000 },
}

const ACTION_LIMITS: Record<string, RateLimitConfig> = {
  create: { limit: 30, windowMs: 60 * 1000 },
  update: { limit: 60, windowMs: 60 * 1000 },
  delete: { limit: 10, windowMs: 60 * 1000 },
}

export function getAuthLimit(endpoint: string): RateLimitConfig | null {
  return AUTH_LIMITS[endpoint] ?? null
}

export function getActionLimit(action: "create" | "update" | "delete"): RateLimitConfig {
  return ACTION_LIMITS[action]
}

export async function checkRateLimit(
  key: string,
  config: RateLimitConfig
): Promise<RateLimitResult> {
  const now = new Date()
  const windowStart = new Date(now.getTime() - config.windowMs)
  const expiresAt = new Date(now.getTime() + config.windowMs)

  const existing = await prisma.rateLimit.findUnique({
    where: { key_windowStart: { key, windowStart } },
  })

  if (!existing) {
    await prisma.rateLimit.create({
      data: { key, count: 1, windowStart: now, expiresAt },
    })
    return { allowed: true, remaining: config.limit - 1, retryAfter: 0 }
  }

  if (existing.count >= config.limit) {
    const retryAfter = Math.ceil((existing.expiresAt.getTime() - now.getTime()) / 1000)
    return { allowed: false, remaining: 0, retryAfter }
  }

  await prisma.rateLimit.update({
    where: { id: existing.id },
    data: { count: { increment: 1 } },
  })

  return { allowed: true, remaining: config.limit - existing.count - 1, retryAfter: 0 }
}

export async function cleanupExpiredRateLimits(): Promise<number> {
  const result = await prisma.rateLimit.deleteMany({
    where: { expiresAt: { lt: new Date() } },
  })
  return result.count
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0].trim()
  }
  return "127.0.0.1"
}
