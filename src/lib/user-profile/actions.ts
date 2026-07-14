"use server";

import { getAuthenticatedUserId } from "@/lib/auth/helpers";
import { createEmailVerificationToken } from "@/lib/auth/helpers";
import { prisma } from "@/lib/db/prisma";
import { sendEmail } from "@/lib/email/client";
import { emailVerificationEmail } from "@/lib/email/templates";
import {
  updateProfileSchema,
  changePasswordSchema,
  deleteAccountSchema,
  type UpdateProfileInput,
  type ChangePasswordInput,
  type DeleteAccountInput,
} from "@/lib/validations/user-profile";

export type ProfileActionResult<T = unknown> =
  | { success: true; data: T }
  | { success: false; error: string };

export type UserProfileData = {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  role: string;
  emailVerified: Date | null;
  createdAt: string;
};

export async function getUserProfile(): Promise<ProfileActionResult<UserProfileData>> {
  try {
    const userId = await getAuthenticatedUserId();

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        role: true,
        emailVerified: true,
        createdAt: true,
      },
    });

    if (!user) {
      return { success: false, error: "User not found" };
    }

    return {
      success: true,
      data: {
        ...user,
        createdAt: user.createdAt.toISOString(),
      },
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch profile";
    return { success: false, error: message };
  }
}

export async function updateUserProfile(
  input: UpdateProfileInput
): Promise<ProfileActionResult<{ emailChanged: boolean }>> {
  try {
    const userId = await getAuthenticatedUserId();

    const parsed = updateProfileSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0].message };
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { email: true },
    });

    if (!user) {
      return { success: false, error: "User not found" };
    }

    const emailChanged = parsed.data.email !== user.email;

    const updateData: {
      name: string;
      email: string;
      image?: string | null;
      emailVerified?: Date | null;
    } = {
      name: parsed.data.name,
      email: parsed.data.email,
    }

    if (parsed.data.image !== undefined) {
      updateData.image = parsed.data.image || null
    }

    if (emailChanged) {
      updateData.emailVerified = null;
    }

    await prisma.user.update({
      where: { id: userId },
      data: updateData,
    });

    if (emailChanged) {
      const token = await createEmailVerificationToken(userId);
      const emailContent = emailVerificationEmail(token);
      await sendEmail({ to: parsed.data.email, ...emailContent });
    }

    return { success: true, data: { emailChanged } };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update profile";
    return { success: false, error: message };
  }
}

export async function changePassword(
  input: ChangePasswordInput
): Promise<ProfileActionResult<null>> {
  try {
    const userId = await getAuthenticatedUserId();

    const parsed = changePasswordSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0].message };
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { password: true },
    });

    if (!user?.password) {
      return { success: false, error: "Unable to change password. Your account may use social login." };
    }

    const bcrypt = await import("bcryptjs");
    const isValid = await bcrypt.compare(parsed.data.currentPassword, user.password);

    if (!isValid) {
      return { success: false, error: "Current password is incorrect." };
    }

    const hashed = await bcrypt.hash(parsed.data.newPassword, 12);

    await prisma.user.update({
      where: { id: userId },
      data: { password: hashed },
    });

    return { success: true, data: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to change password";
    return { success: false, error: message };
  }
}

export async function deleteAccount(
  input: DeleteAccountInput
): Promise<ProfileActionResult<null>> {
  try {
    const userId = await getAuthenticatedUserId();

    const parsed = deleteAccountSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0].message };
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { password: true },
    });

    if (!user?.password) {
      return { success: false, error: "Unable to delete account. Your account may use social login." };
    }

    const bcrypt = await import("bcryptjs");
    const isValid = await bcrypt.compare(parsed.data.password, user.password);

    if (!isValid) {
      return { success: false, error: "Incorrect password." };
    }

    const now = new Date();

    await prisma.$transaction([
      prisma.note.updateMany({ where: { userId }, data: { deletedAt: now } }),
      prisma.task.updateMany({ where: { userId }, data: { deletedAt: now } }),
      prisma.project.updateMany({ where: { userId }, data: { deletedAt: now } }),
      prisma.client.updateMany({ where: { userId }, data: { deletedAt: now } }),
      prisma.user.update({ where: { id: userId }, data: { deletedAt: now } }),
    ]);

    return { success: true, data: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete account";
    return { success: false, error: message };
  }
}
