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
import { withRateLimit } from "@/lib/rate-limit/actions";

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
  return withRateLimit("update", async () => {
    const userId = await getAuthenticatedUserId();

    const parsed = updateProfileSchema.safeParse(input);
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message);
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { email: true },
    });

    if (!user) {
      throw new Error("User not found");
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

    return { emailChanged };
  }) as Promise<ProfileActionResult<{ emailChanged: boolean }>>;
}

export async function uploadAvatar(
  formData: FormData
): Promise<ProfileActionResult<{ url: string; publicId: string }>> {
  try {
    const userId = await getAuthenticatedUserId();

    const file = formData.get("file") as File | null;
    if (!file) {
      return { success: false, error: "No file provided" };
    }

    if (!file.type.startsWith("image/")) {
      return { success: false, error: "Only images are allowed" };
    }

    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      return { success: false, error: "Image must be less than 2MB" };
    }

    const { uploadToCloudinary, deleteFromCloudinary } = await import("@/lib/upload/cloudinary");

    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { image: true },
    });

    if (existingUser?.image && existingUser.image.includes("cloudinary.com")) {
      const oldPublicId = existingUser.image.split("/upload/")[1]?.replace(/\.[^.]+$/, "");
      if (oldPublicId) {
        await deleteFromCloudinary(oldPublicId, "image").catch(() => {});
      }
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = `avatar_${userId}_${Date.now()}`;

    const result = await uploadToCloudinary(buffer, "avatars", filename, file.type);

    await prisma.user.update({
      where: { id: userId },
      data: { image: result.url },
    });

    return { success: true, data: { url: result.url, publicId: result.publicId } };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to upload avatar";
    return { success: false, error: message };
  }
}

export async function changePassword(
  input: ChangePasswordInput
): Promise<ProfileActionResult<null>> {
  return withRateLimit("update", async () => {
    const userId = await getAuthenticatedUserId();

    const parsed = changePasswordSchema.safeParse(input);
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message);
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { password: true },
    });

    if (!user?.password) {
      throw new Error("Unable to change password. Your account may use social login.");
    }

    const bcrypt = await import("bcryptjs");
    const isValid = await bcrypt.compare(parsed.data.currentPassword, user.password);

    if (!isValid) {
      throw new Error("Current password is incorrect.");
    }

    const hashed = await bcrypt.hash(parsed.data.newPassword, 12);

    await prisma.user.update({
      where: { id: userId },
      data: { password: hashed },
    });

    return null;
  }) as Promise<ProfileActionResult<null>>;
}

export async function deleteAccount(
  input: DeleteAccountInput
): Promise<ProfileActionResult<null>> {
  return withRateLimit("delete", async () => {
    const userId = await getAuthenticatedUserId();

    const parsed = deleteAccountSchema.safeParse(input);
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message);
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { password: true },
    });

    if (!user?.password) {
      throw new Error("Unable to delete account. Your account may use social login.");
    }

    const bcrypt = await import("bcryptjs");
    const isValid = await bcrypt.compare(parsed.data.password, user.password);

    if (!isValid) {
      throw new Error("Incorrect password.");
    }

    const now = new Date();

    await prisma.$transaction([
      prisma.note.updateMany({ where: { userId }, data: { deletedAt: now } }),
      prisma.task.updateMany({ where: { userId }, data: { deletedAt: now } }),
      prisma.project.updateMany({ where: { userId }, data: { deletedAt: now } }),
      prisma.client.updateMany({ where: { userId }, data: { deletedAt: now } }),
      prisma.user.update({ where: { id: userId }, data: { deletedAt: now } }),
    ]);

    return null;
  }) as Promise<ProfileActionResult<null>>;
}
