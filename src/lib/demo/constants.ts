// Safe to import from both server and client code.

/**
 * The demo account. `.invalid` is a reserved TLD, so this address can never
 * receive mail (password-reset / verification flows can't be abused) and can
 * never collide with a real signup.
 */
export const DEMO_EMAIL = "demo@aiagency-os.invalid"
export const DEMO_NAME = "Alex Rivera"
export const DEMO_ORG_NAME = "BlueSky Creative Agency"
export const DEMO_ORG_SLUG = "demo-workspace"

export const DEMO_MESSAGE =
  "This is a read-only demo. Create a free account to make changes."

/** Re-seed the demo workspace when it is older than this (keeps dates fresh). */
export const DEMO_REFRESH_MS = 3 * 24 * 60 * 60 * 1000

export function isDemoEmail(email: string | null | undefined): boolean {
  return !!email && email.trim().toLowerCase() === DEMO_EMAIL
}

/** Set DEMO_MODE=off to disable the public demo entirely. */
export function isDemoEnabled(): boolean {
  return process.env.DEMO_MODE !== "off"
}
