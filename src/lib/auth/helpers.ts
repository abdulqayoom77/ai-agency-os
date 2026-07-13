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
