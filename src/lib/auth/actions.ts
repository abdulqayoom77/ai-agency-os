"use server";

import { signIn } from "@/lib/auth/auth";
import { registerSchema } from "@/lib/validations/auth";

export type AuthState = {
  error: string | null;
  success: boolean;
};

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

  return { error: null, success: true };
}

export async function signInWithGitHub() {
  await signIn("github", { redirectTo: "/dashboard" });
}
