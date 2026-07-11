"use server";

import { signIn } from "@/lib/auth/auth";
import { AuthError } from "next-auth";
import { registerSchema } from "@/lib/validations/auth";

export type AuthState = {
  error: string | null;
  success: boolean;
};

export async function authenticate(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  try {
    await signIn("credentials", formData, { redirectTo: "/dashboard" });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: "Invalid email or password.", success: false };
        default:
          return { error: "Something went wrong.", success: false };
      }
    }
    throw error;
  }
  return { error: null, success: false };
}

export async function register(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message, success: false };
  }

  const { name, email, password } = parsed.data;

  const { prisma } = await import("@/lib/db/prisma");
  const bcrypt = await import("bcryptjs");

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "An account with this email already exists.", success: false };
  }

  const hashed = await bcrypt.hash(password, 12);
  await prisma.user.create({
    data: { name, email, password: hashed },
  });

  try {
    await signIn("credentials", { email, password, redirectTo: "/dashboard" });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Account created but sign-in failed. Please log in.", success: false };
    }
    throw error;
  }

  return { error: null, success: true };
}

export async function signInWithGitHub() {
  await signIn("github", { redirectTo: "/dashboard" });
}
