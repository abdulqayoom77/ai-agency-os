import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/db/prisma";
import Credentials from "next-auth/providers/credentials";
import authConfig from "./auth.config";
import { DEMO_EMAIL, isDemoEmail, isDemoEnabled } from "@/lib/demo/constants";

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
  providers: [
    ...authConfig.providers,
    // Passwordless sign-in that can only ever resolve to the read-only demo
    // account. Writes by this account are blocked in the Prisma client.
    Credentials({
      id: "demo",
      name: "Demo",
      credentials: {},
      async authorize() {
        if (!isDemoEnabled()) return null;
        const user = await prisma.user.findUnique({ where: { email: DEMO_EMAIL } });
        if (!user) return null;
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          emailVerified: user.emailVerified,
        };
      },
    }),
  ],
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
    async signIn({ user, account }) {
      // For OAuth providers (GitHub), create default organization if user doesn't have one
      if (account?.provider === "github" && user?.id) {
        const existingMembership = await prisma.membership.findFirst({
          where: { userId: user.id },
        });

        if (!existingMembership) {
          const name = user.name || "User";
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
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name ?? token.name;
        token.email = user.email ?? token.email;
        token.fetchedAt = Date.now();

        // Fetch organization ID for new sign-ins
        try {
          const membership = await withTimeout(
            prisma.membership.findFirst({
              where: { userId: user.id },
              select: { organizationId: true },
              orderBy: { createdAt: "asc" },
            }),
            DB_TIMEOUT,
          );
          if (membership) {
            token.organizationId = membership.organizationId;
          }
        } catch {
          // Keep token without organizationId if query fails
        }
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
      session.user.image = null;
      session.user.emailVerified = null;
      session.user.organizationId = String(token.organizationId ?? "");
      session.user.isDemo = isDemoEmail(token.email);
      return session;
    },
  },
});
