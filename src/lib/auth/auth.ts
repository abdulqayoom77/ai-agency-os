import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/db/prisma";
import authConfig from "./auth.config";

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`DB query timed out after ${ms}ms`)), ms)
    ),
  ]);
}

const DB_TIMEOUT = 5000;

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma as Parameters<typeof PrismaAdapter>[0]),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    async authorized({ auth }) {
      return !!auth;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name ?? token.name;
        token.email = user.email ?? token.email;
        token.image = user.image ?? token.image;
        const adapterUser = user as typeof user & { emailVerified?: Date | null };
        token.emailVerified = adapterUser.emailVerified ?? null;
        token.fetchedAt = Date.now();
      } else if (token.id) {
        const lastFetched = typeof token.fetchedAt === "number" ? token.fetchedAt : 0;
        if (Date.now() - lastFetched > 5 * 60 * 1000) {
          try {
            const dbUser = await withTimeout(
              prisma.user.findUnique({
                where: { id: String(token.id) },
                select: { name: true, email: true },
              }),
              DB_TIMEOUT,
            );
            if (dbUser) {
              token.name = dbUser.name ?? token.name;
              token.email = dbUser.email ?? token.email;
            }
            token.fetchedAt = Date.now();
          } catch {
            // Keep stale token values if DB query fails or times out
          }
        }
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = String(token.id ?? "");
      session.user.name = String(token.name ?? "");
      session.user.email = String(token.email ?? "");
      session.user.image = token.image ? String(token.image) : null;
      session.user.emailVerified = null;
      return session;
    },
  },
});
