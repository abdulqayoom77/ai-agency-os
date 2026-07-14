import { auth } from "@/lib/auth/auth";
import { NextResponse } from "next/server";

const emailVerificationEnabled = !!process.env.RESEND_API_KEY;

export const proxy = auth((req) => {
  const isLoggedIn = !!req.auth;
  const { pathname } = req.nextUrl;

  const isAuthPage =
    pathname.startsWith("/login") ||
    pathname.startsWith("/register") ||
    pathname.startsWith("/forgot-password") ||
    pathname.startsWith("/reset-password") ||
    pathname.startsWith("/verify-email");
  const isApiAuth = pathname.startsWith("/api/auth");
  const isStatic = pathname.startsWith("/_next") || pathname.includes(".");

  if (isApiAuth || isStatic) {
    return NextResponse.next();
  }

  if (isAuthPage) {
    const isVerified = !!req.auth?.user?.emailVerified;
    if (isLoggedIn && isVerified && !pathname.startsWith("/verify-email")) {
      return NextResponse.redirect(new URL("/dashboard", req.nextUrl.origin));
    }
    return NextResponse.next();
  }

  const isProtected =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/settings") ||
    pathname.startsWith("/clients") ||
    pathname.startsWith("/projects") ||
    pathname.startsWith("/tasks");

  if (isProtected && !isLoggedIn) {
    const signInUrl = new URL("/login", req.nextUrl.origin);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  if (emailVerificationEnabled && isProtected && isLoggedIn && !req.auth?.user?.emailVerified) {
    const email = req.auth?.user?.email ?? "";
    return NextResponse.redirect(
      new URL(`/verify-email/pending?email=${encodeURIComponent(email)}`, req.nextUrl.origin),
    );
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
