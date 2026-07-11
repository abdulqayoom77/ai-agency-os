# Changelog

## v0.2.0 - Authentication

### Added
- Auth.js v5 with GitHub OAuth and Credentials providers
- Prisma schema (User, Account, Session, VerificationToken)
- Login page with GitHub button and email/password form
- Register page with name/email/password form
- Route protection via proxy.ts
- SessionProvider integration
- UserMenu connected to real session data
- Zod validation schemas for auth forms
- Server actions for authenticate, register, signIn, signOut

### Changed
- UserMenu now uses useSession() instead of hardcoded data
- Root layout wrapped with AuthProvider

## v0.1.0 - Foundation

### Added
- Next.js 16 + TypeScript foundation
- shadcn/ui design system
- Dashboard shell
- Theme support
- Shared component library
- AI development workflow
- Architecture documentation
- Project standards
- Cleanup workflow

