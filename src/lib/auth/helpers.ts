import { randomBytes } from "crypto";
import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/db/prisma";

export async function getAuthenticatedUserId(): Promise<string> {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true },
  });
  if (!user) {
    throw new Error("User not found");
  }
  return session.user.id;
}

export function generateToken(): string {
  return randomBytes(32).toString("hex");
}

const TOKEN_EXPIRY_HOURS = 1;

export async function createPasswordResetToken(userId: string): Promise<string> {
  await prisma.passwordResetToken.deleteMany({ where: { userId } });
  const token = generateToken();
  await prisma.passwordResetToken.create({
    data: {
      token,
      userId,
      expiresAt: new Date(Date.now() + TOKEN_EXPIRY_HOURS * 60 * 60 * 1000),
    },
  });
  return token;
}

export async function validatePasswordResetToken(token: string): Promise<{ userId: string } | null> {
  const record = await prisma.passwordResetToken.findUnique({ where: { token } });
  if (!record || record.expiresAt < new Date()) {
    if (record) await prisma.passwordResetToken.delete({ where: { id: record.id } });
    return null;
  }
  return { userId: record.userId };
}

export async function invalidatePasswordResetTokens(userId: string): Promise<void> {
  await prisma.passwordResetToken.deleteMany({ where: { userId } });
}

export async function createEmailVerificationToken(userId: string): Promise<string> {
  await prisma.emailVerificationToken.deleteMany({ where: { userId } });
  const token = generateToken();
  await prisma.emailVerificationToken.create({
    data: {
      token,
      userId,
      expiresAt: new Date(Date.now() + TOKEN_EXPIRY_HOURS * 60 * 60 * 1000),
    },
  });
  return token;
}

export async function validateEmailVerificationToken(token: string): Promise<{ userId: string } | null> {
  const record = await prisma.emailVerificationToken.findUnique({ where: { token } });
  if (!record || record.expiresAt < new Date()) {
    if (record) await prisma.emailVerificationToken.delete({ where: { id: record.id } });
    return null;
  }
  return { userId: record.userId };
}

export async function invalidateEmailVerificationTokens(userId: string): Promise<void> {
  await prisma.emailVerificationToken.deleteMany({ where: { userId } });
}
