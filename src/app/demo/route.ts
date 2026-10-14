import { NextResponse } from "next/server"
import { AuthError } from "next-auth"
import { auth, signIn } from "@/lib/auth/auth"
import { prisma } from "@/lib/db/prisma"
import { checkRateLimit, getClientIp } from "@/lib/rate-limit"
import { isDemoEnabled } from "@/lib/demo/constants"
import { ensureDemoData } from "@/lib/demo/seed"
import type { PrismaClient } from "@/generated/prisma/client"

export const dynamic = "force-dynamic"
export const maxDuration = 60

/**
 * Entry point for the public demo. Seeds (or refreshes) the shared demo
 * workspace, signs the visitor in as the read-only demo account and sends them
 * to the dashboard. Writes by that account are blocked at the database layer.
 */
export async function GET(request: Request) {
  const origin = new URL(request.url).origin

  if (!isDemoEnabled()) {
    return NextResponse.redirect(new URL("/", origin))
  }

  const session = await auth()
  if (session?.user?.id) {
    // Real users keep their own workspace; an existing demo session just continues.
    return NextResponse.redirect(new URL("/dashboard", origin))
  }

  const ip = getClientIp(request.headers)
  const limit = await checkRateLimit(`demo:${ip}`, { limit: 20, windowMs: 10 * 60 * 1000 })
  if (!limit.allowed) {
    return NextResponse.redirect(new URL("/?demo=busy", origin))
  }

  try {
    await ensureDemoData(prisma as unknown as PrismaClient)
    await signIn("demo", { redirectTo: "/dashboard" })
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.redirect(new URL("/login?error=Default", origin))
    }
    // signIn signals success by throwing a framework redirect: let it through.
    throw error
  }

  return NextResponse.redirect(new URL("/dashboard", origin))
}
