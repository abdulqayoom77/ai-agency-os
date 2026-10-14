import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/db/prisma";
import { NextResponse } from "next/server";
import { checkRateLimit, getAuthLimit, getClientIp, cleanupExpiredRateLimits } from "@/lib/rate-limit";

const emailVerificationEnabled = !!process.env.SMTP_USER;

let lastCleanup = 0;
const CLEANUP_INTERVAL = 5 * 60 * 1000;

export const proxy = auth(async (req) => {
  // A session without a user id is invalid (stale/foreign cookie); treat it as logged out
  // so /login and /dashboard can't redirect to each other forever.
  const isLoggedIn = !!req.auth?.user?.id;
  // Demo visitors must still be able to reach /login and /register to create a real account.
  const isDemo = !!req.auth?.user?.isDemo;
  const { pathname } = req.nextUrl;

  const isApiAuth = pathname.startsWith("/api/auth");
  const lastSegment = pathname.split("/").pop() ?? "";
  const isStatic = pathname.startsWith("/_next") || lastSegment.includes(".");

  if (isApiAuth || isStatic) {
    return NextResponse.next();
  }

  const now = Date.now();
  if (now - lastCleanup > CLEANUP_INTERVAL) {
    lastCleanup = now;
    cleanupExpiredRateLimits().catch(() => {});
  }

  const ip = getClientIp(req.headers);

  if (pathname === "/login" && req.method === "POST") {
    const limit = getAuthLimit("login")
    if (limit) {
      const result = await checkRateLimit(`auth:login:${ip}`, limit)
      if (!result.allowed) {
        return NextResponse.json(
          { error: "Too many login attempts. Please try again later.", retryAfter: result.retryAfter },
          { status: 429, headers: { "Retry-After": String(result.retryAfter) } }
        )
      }
    }
  }

  if (pathname === "/register" && req.method === "POST") {
    const limit = getAuthLimit("register")
    if (limit) {
      const result = await checkRateLimit(`auth:register:${ip}`, limit)
      if (!result.allowed) {
        return NextResponse.json(
          { error: "Too many registration attempts. Please try again later.", retryAfter: result.retryAfter },
          { status: 429, headers: { "Retry-After": String(result.retryAfter) } }
        )
      }
    }
  }

  if (pathname === "/forgot-password" && req.method === "POST") {
    const limit = getAuthLimit("forgot-password")
    if (limit) {
      const result = await checkRateLimit(`auth:forgot-password:${ip}`, limit)
      if (!result.allowed) {
        return NextResponse.json(
          { error: "Too many password reset attempts. Please try again later.", retryAfter: result.retryAfter },
          { status: 429, headers: { "Retry-After": String(result.retryAfter) } }
        )
      }
    }
  }

  if (pathname === "/reset-password" && req.method === "POST") {
    const limit = getAuthLimit("reset-password")
    if (limit) {
      const result = await checkRateLimit(`auth:reset-password:${ip}`, limit)
      if (!result.allowed) {
        return NextResponse.json(
          { error: "Too many password reset attempts. Please try again later.", retryAfter: result.retryAfter },
          { status: 429, headers: { "Retry-After": String(result.retryAfter) } }
        )
      }
    }
  }

  if (pathname === "/verify-email" && req.method === "POST") {
    const limit = getAuthLimit("verify-email-resend")
    if (limit) {
      const result = await checkRateLimit(`auth:verify-email-resend:${ip}`, limit)
      if (!result.allowed) {
        return NextResponse.json(
          { error: "Too many verification attempts. Please try again later.", retryAfter: result.retryAfter },
          { status: 429, headers: { "Retry-After": String(result.retryAfter) } }
        )
      }
    }
  }

  const isAuthPage =
    pathname.startsWith("/login") ||
    pathname.startsWith("/register") ||
    pathname.startsWith("/forgot-password") ||
    pathname.startsWith("/reset-password") ||
    pathname.startsWith("/verify-email");

  if (isAuthPage) {
    if (isLoggedIn && !isDemo && !pathname.startsWith("/verify-email")) {
      // Check email verification from DB (not in JWT to keep cookie small)
      let isVerified = false;
      if (emailVerificationEnabled && req.auth?.user?.id) {
        try {
          const user = await prisma.user.findUnique({
            where: { id: req.auth.user.id },
            select: { emailVerified: true },
          });
          isVerified = !!user?.emailVerified;
        } catch {
          isVerified = false;
        }
      } else {
        isVerified = true;
      }
      if (isVerified) {
        return NextResponse.redirect(new URL("/dashboard", req.nextUrl.origin));
      }
    }
    return NextResponse.next();
  }

  const isProtected =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/settings") ||
    pathname.startsWith("/clients") ||
    pathname.startsWith("/projects") ||
    pathname.startsWith("/tasks") ||
    pathname.startsWith("/files") ||
    pathname.startsWith("/knowledge-base") ||
    pathname.startsWith("/prompt-templates");

  if (isProtected && !isLoggedIn) {
    const signInUrl = new URL("/login", req.nextUrl.origin);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  if (isProtected && isLoggedIn && req.auth?.user?.id) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.auth.user.id },
        select: { id: true },
      });
      if (!user) {
        const signInUrl = new URL("/login", req.nextUrl.origin);
        signInUrl.searchParams.set("callbackUrl", pathname);
        const response = NextResponse.redirect(signInUrl);
        // Also clears chunked cookies (e.g. authjs.session-token.0)
        for (const { name } of req.cookies.getAll()) {
          if (name.includes("authjs.session-token")) response.cookies.delete(name);
        }
        return response;
      }
    } catch {
      // If DB fails, allow through (don't block on infra issues)
    }
  }

  if (emailVerificationEnabled && isProtected && isLoggedIn && req.auth?.user?.id) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.auth.user.id },
        select: { emailVerified: true },
      });
      if (!user?.emailVerified) {
        const email = req.auth?.user?.email ?? "";
        return NextResponse.redirect(
          new URL(`/verify-email/pending?email=${encodeURIComponent(email)}`, req.nextUrl.origin),
        );
      }
    } catch {
      // If DB fails, allow through (don't block on infra issues)
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
