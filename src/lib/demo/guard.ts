import { DEMO_MESSAGE, isDemoEmail } from "./constants"

/**
 * Throws if the current request belongs to the demo account.
 *
 * Used by (a) the Prisma write guard, so the demo user can never modify data
 * regardless of what the UI allows, and (b) code paths with external cost or
 * side effects (AI calls, uploads).
 *
 * Outside a request scope (scripts, tests without a session) there is no
 * session to inspect, so the call is a no-op.
 */
export async function assertNotDemo(): Promise<void> {
  let email: string | null | undefined
  try {
    // Imported lazily: auth.ts imports the Prisma client, which imports this module.
    const { auth } = await import("@/lib/auth/auth")
    const session = await auth()
    email = session?.user?.email
  } catch {
    return
  }
  if (isDemoEmail(email)) {
    throw new Error(DEMO_MESSAGE)
  }
}

export async function isDemoRequest(): Promise<boolean> {
  try {
    await assertNotDemo()
    return false
  } catch {
    return true
  }
}
