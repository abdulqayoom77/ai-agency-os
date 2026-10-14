"use server";

import { headers } from "next/headers";
import { signIn } from "@/lib/auth/auth";
import { prisma } from "@/lib/db/prisma";
import {
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@/lib/validations/auth";
import {
  createPasswordResetToken,
  validatePasswordResetToken,
  invalidatePasswordResetTokens,
  createEmailVerificationToken,
  validateEmailVerificationToken,
  invalidateEmailVerificationTokens,
} from "@/lib/auth/helpers";
import { sendEmail } from "@/lib/email/client";
import { passwordResetEmail, emailVerificationEmail } from "@/lib/email/templates";
import { getAuthLimit, checkRateLimit, getClientIp } from "@/lib/rate-limit";

export type AuthState = {
  error: string | null;
  success: boolean;
};

async function checkAuthRateLimit(endpoint: string): Promise<{ allowed: boolean; error?: string }> {
  const config = getAuthLimit(endpoint);
  if (!config) return { allowed: true };

  const hdrs = await headers();
  const ip = getClientIp(hdrs);
  const key = `auth:${endpoint}:${ip}`;
  const result = await checkRateLimit(key, config);

  if (!result.allowed) {
    const retryMinutes = Math.ceil(result.retryAfter / 60);
    return {
      allowed: false,
      error: `Too many attempts. Please try again in ${retryMinutes} minute${retryMinutes > 1 ? "s" : ""}.`,
    };
  }
  return { allowed: true };
}

export async function register(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const rl = await checkAuthRateLimit("register");
  if (!rl.allowed) return { error: rl.error!, success: false };

  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message, success: false };
  }

  const { name, email, password } = parsed.data;
  const bcrypt = await import("bcryptjs");

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "An account with this email already exists.", success: false };
  }

  const hashed = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashed,
    },
    select: { id: true },
  });

  // Create default organization for the user
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const uniqueSlug = `${slug}-${user.id.slice(0, 8)}`;

  await prisma.organization.create({
    data: {
      name: `${name}'s Workspace`,
      slug: uniqueSlug,
      memberships: {
        create: {
          userId: user.id,
          role: "OWNER",
        },
      },
    },
  });

  const token = await createEmailVerificationToken(user.id);
  const emailContent = emailVerificationEmail(token);
  await sendEmail({ to: email, ...emailContent });

  return { error: null, success: true };
}

export async function signInWithGitHub() {
  await signIn("github", { redirectTo: "/dashboard" });
}

export async function requestPasswordReset(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const rl = await checkAuthRateLimit("forgot-password");
  if (!rl.allowed) return { error: rl.error!, success: false };

  const parsed = forgotPasswordSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message, success: false };
  }

  const { email } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });

  if (user) {
    const token = await createPasswordResetToken(user.id);
    const emailContent = passwordResetEmail(token);
    await sendEmail({ to: email, ...emailContent });
  }

  return { error: null, success: true };
}

export async function resetPassword(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const rl = await checkAuthRateLimit("reset-password");
  if (!rl.allowed) return { error: rl.error!, success: false };

  const parsed = resetPasswordSchema.safeParse({
    token: formData.get("token"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message, success: false };
  }

  const { token, password } = parsed.data;
  const result = await validatePasswordResetToken(token);

  if (!result) {
    return { error: "Invalid or expired reset link.", success: false };
  }

  const bcrypt = await import("bcryptjs");
  const hashed = await bcrypt.hash(password, 12);

  await prisma.user.update({
    where: { id: result.userId },
    data: { password: hashed },
  });
  await invalidatePasswordResetTokens(result.userId);

  return { error: null, success: true };
}

export async function verifyEmail(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const token = formData.get("token") as string;

  if (!token) {
    return { error: "Token is required.", success: false };
  }

  const result = await validateEmailVerificationToken(token);

  if (!result) {
    return { error: "Invalid or expired verification link.", success: false };
  }

  await prisma.user.update({
    where: { id: result.userId },
    data: { emailVerified: new Date() },
  });
  await invalidateEmailVerificationTokens(result.userId);

  return { error: null, success: true };
}

export async function resendVerificationEmail(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const rl = await checkAuthRateLimit("verify-email-resend");
  if (!rl.allowed) return { error: rl.error!, success: false };

  const email = formData.get("email") as string;

  if (!email) {
    return { error: "Email is required.", success: false };
  }

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || user.emailVerified) {
    return { error: null, success: true };
  }

  const token = await createEmailVerificationToken(user.id);
  const emailContent = emailVerificationEmail(token);
  await sendEmail({ to: email, ...emailContent });

  return { error: null, success: true };
}

export async function checkEmailStatus(email: string): Promise<{ exists: boolean; verified: boolean }> {
  const user = await prisma.user.findUnique({
    where: { email },
    select: { emailVerified: true },
  });

  if (!user) return { exists: false, verified: false };
  return { exists: true, verified: !!user.emailVerified };
}

export async function validateLogin(email: string, password: string): Promise<{ valid: boolean }> {
  const user = await prisma.user.findUnique({
    where: { email },
    select: { password: true },
  });

  if (!user || !user.password) return { valid: false };

  const bcrypt = await import("bcryptjs");
  const valid = await bcrypt.compare(password, user.password);
  return { valid };
}
