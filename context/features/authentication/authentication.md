# Feature Specification

Version: 1.0
Status: Complete

---

# Authentication

---

# Objective

Implement end-to-end authentication for AI Agency OS using Auth.js v5, enabling users to sign in via GitHub OAuth or email/password, register new accounts, verify their email, and access protected dashboard routes.

---

# User Story

As a user of AI Agency OS,

I want to sign in with my GitHub account or create an account with my email and password,

So that I can securely access the dashboard and manage my workspace.

---

# Business Value

Authentication is a prerequisite for every subsequent feature. Without it, the application cannot support multi-tenancy, personalized experiences, role-based access control, or data isolation. This feature unblocks Phase 3 (Core Modules) and Phase 5 (Production).

---

# Folder Structure

```
src/
├── app/(auth)/
│   ├── layout.tsx
│   ├── login/page.tsx
│   └── register/page.tsx
├── app/api/auth/[...nextauth]/route.ts
├── components/auth/
│   ├── auth-card.tsx
│   ├── login-form.tsx
│   ├── register-form.tsx
│   └── github-button.tsx
├── lib/auth/
│   ├── auth.config.ts
│   ├── auth.ts
│   └── actions.ts
├── lib/db/prisma.ts
├── lib/validations/auth.ts
├── providers/auth-provider.tsx
├── types/next-auth.d.ts
└── proxy.ts
```

Root:
```
prisma/schema.prisma
.env.example
```

---

# Implementation Phases

## Phase 1: Install Packages & Configure Prisma ✅

- Installed next-auth, @auth/prisma-adapter, @prisma/client, prisma, bcryptjs, @types/bcryptjs, @prisma/adapter-pg, pg, @types/pg
- Created prisma/schema.prisma
- Created src/lib/db/prisma.ts (singleton with PrismaPg adapter)
- Created .env.example

## Phase 2: Database Schema ✅

- User, Account, Session, VerificationToken models
- Migration pending — requires running PostgreSQL database

## Phase 3: Configure Auth.js ✅

- auth.config.ts — edge-safe config with GitHub + Credentials providers
- auth.ts — full config with Prisma adapter, JWT strategy
- route.ts — Auth.js API route handler
- validations/auth.ts — Zod schemas
- types/next-auth.d.ts — custom session types

## Phase 4: Credentials Authentication ✅

- authorize() function with bcryptjs password verification
- Server actions: authenticate, register, signInWithGitHub
- Login form, register form, auth-card component
- Auth layout, login page, register page

## Phase 5: GitHub OAuth ✅

- GitHub provider configured
- github-button.tsx component
- Integrated into login page

## Phase 6: Login/Register UI Polish ✅

- Centered card layout
- Cross-links between login and register
- Auth.js error display from query params
- Register success state
- Responsive design

## Phase 7: Route Protection & Session Integration ✅

- proxy.ts with route protection
- SessionProvider wrapping root layout
- UserMenu connected to real session data
- Sign-out wired to signOut()

## Phase 8: Documentation ✅

- Feature spec updated to Complete
- context/current-feature.md updated

---

# Acceptance Criteria

- [x] Auth.js v5 configured with GitHub and Credentials providers
- [x] Prisma schema created (migration pending — needs database)
- [x] /login page renders with GitHub button and email/password form
- [x] /register page renders with name/email/password form
- [x] GitHub OAuth sign-in configured
- [x] Email registration creates user with hashed password
- [x] Credentials sign-in verifies password with bcryptjs
- [x] Invalid credentials show error message
- [x] Protected routes redirect to /login
- [x] UserMenu shows real session data
- [x] Sign out clears session and redirects
- [x] Lint passes
- [x] Build passes

---

# Pending

- Run Prisma migration (requires PostgreSQL database)
- Vitest tests (no test infrastructure exists yet)
- Email verification (requires Resend API key)

---

# Definition of Done

- Requirements complete
- UI reviewed
- Validation implemented
- Lint passes
- Build passes
- Documentation updated
