"use server"

import { getAuthenticatedUserId } from "@/lib/auth/helpers"
import { checkRateLimit, getActionLimit } from "@/lib/rate-limit"

export type RateLimitActionResult<T = unknown> =
  | { success: true; data: T }
  | { success: false; error: string; retryAfter: number }

export async function withRateLimit<T>(
  action: "create" | "update" | "delete",
  fn: () => Promise<T>
): Promise<RateLimitActionResult<T>> {
  try {
    const userId = await getAuthenticatedUserId()
    const config = getActionLimit(action)
    const key = `action:${action}:${userId}`

    const result = await checkRateLimit(key, config)
    if (!result.allowed) {
      const retryMinutes = Math.ceil(result.retryAfter / 60)
      return {
        success: false,
        error: `Too many ${action} operations. Please try again in ${retryMinutes} minute${retryMinutes > 1 ? "s" : ""}.`,
        retryAfter: result.retryAfter,
      }
    }

    const data = await fn()
    return { success: true, data }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Action failed"
    return { success: false, error: message, retryAfter: 0 }
  }
}
