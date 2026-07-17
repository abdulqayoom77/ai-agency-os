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

export async function getOrganizationId(): Promise<string> {
  const userId = await getAuthenticatedUserId();
  const membership = await prisma.membership.findFirst({
    where: { userId },
    select: { organizationId: true },
    orderBy: { createdAt: "asc" },
  });
  if (!membership) {
    throw new Error("No organization found for user");
  }
  return membership.organizationId;
}

export async function getOrganizationIdForUser(userId: string): Promise<string> {
  const membership = await prisma.membership.findFirst({
    where: { userId },
    select: { organizationId: true },
    orderBy: { createdAt: "asc" },
  });
  if (!membership) {
    throw new Error("No organization found for user");
  }
  return membership.organizationId;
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
  // Atomic: delete valid token and return userId in one operation
  const now = new Date()
  const result = await prisma.$queryRaw<{ userId: string }[]>`
    DELETE FROM "PasswordResetToken"
    WHERE token = ${token} AND "expiresAt" > ${now}
    RETURNING "userId"
  `
  if (result.length > 0) {
    return { userId: result[0].userId }
  }
  // Clean up expired token if present
  await prisma.passwordResetToken.deleteMany({ where: { token } })
  return null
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
  const now = new Date()
  const result = await prisma.$queryRaw<{ userId: string }[]>`
    DELETE FROM "EmailVerificationToken"
    WHERE token = ${token} AND "expiresAt" > ${now}
    RETURNING "userId"
  `
  if (result.length > 0) {
    return { userId: result[0].userId }
  }
  await prisma.emailVerificationToken.deleteMany({ where: { token } })
  return null
}

export async function invalidateEmailVerificationTokens(userId: string): Promise<void> {
  await prisma.emailVerificationToken.deleteMany({ where: { userId } });
}
