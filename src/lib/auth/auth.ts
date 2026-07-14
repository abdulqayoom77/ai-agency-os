import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/db/prisma";
import authConfig from "./auth.config";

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
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = String(token.id ?? "");
      session.user.name = String(token.name ?? "");
      session.user.email = String(token.email ?? "");
      session.user.image = token.image ? String(token.image) : null;
      session.user.emailVerified = token.emailVerified
        ? new Date(String(token.emailVerified))
        : null;
      return session;
    },
  },
});
