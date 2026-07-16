# AI Agency OS Architecture

Version: 2.0
Last Updated: 2026-07-12
Status: Active

---

# Overview

AI Agency OS is a production-ready, multi-tenant SaaS application built with modern web technologies and AI-assisted development.

The application prioritizes:

- Scalability
- Maintainability
- Security
- Performance
- Reusability
- Developer Experience

Prototype code is never acceptable.

---

# Core Principles

Every feature must follow these principles:

- Production-ready code only
- Security over convenience
- Simplicity over cleverness
- Reusability over duplication
- Scalability over shortcuts
- Consistency over personal preference
- Readability over brevity

---

# Technology Stack

## Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Premium-* components (project-specific enhanced UI primitives)

## Backend

- Next.js Server Actions
- Prisma ORM
- PostgreSQL (Neon)

## Authentication

- Auth.js v5

## Storage

- Cloudflare R2

## Email

- Nodemailer (SMTP)

## Rate Limiting

- Upstash Redis

## Validation

- Zod

## Forms

- React Hook Form

## Animations

- Framer Motion (via `lib/animations.ts` and `providers/animations-provider.tsx`)

## Testing

- Vitest
- Playwright MCP

## Deployment

- Vercel

---

# Project Structure

```
src/
│
├── app/                    # App Router routes & layouts
│
├── components/
│   ├── ui/                 # shadcn/ui primitives + premium-* components
│   ├── layout/             # Sidebar, navigation, layout components
│   ├── shared/             # Reusable application components
│   └── dashboard/          # Dashboard-specific components
│
├── config/                 # Application configuration
│
├── hooks/                  # Reusable React hooks
│
├── lib/
│   ├── auth/
│   ├── db/
│   ├── validations/
│   ├── services/
│   ├── utils/
│   └── animations.ts       # Animation tokens and variants
│
├── providers/              # Global providers (incl. animations-provider.tsx)
│
├── types/                  # Shared TypeScript types
│
└── middleware.ts
```

---

# Layer Responsibilities

## UI Layer

Responsible for:

- Rendering
- User interaction
- Layout

Never:

- Query databases
- Perform business logic
- Handle authorization

---

## Server Actions

Responsible for:

- CRUD
- Validation
- Authorization
- Calling database layer

Never:

- Render UI

---

## Database Layer

Location

```
lib/db/
```

Responsible for:

- Prisma queries
- Transactions
- Database helpers

Never access Prisma from:

- Components
- Hooks
- Client Components

---

## Validation Layer

Location

```
lib/validations/
```

All schemas use Zod.

Validation occurs on:

- Client
- Server

---

# Component Organization

Components are divided into categories.

## ui/

Contains shadcn/ui primitives and premium-* components.

Responsibilities:

- Generic UI building blocks
- No business logic
- No application-specific behavior

Premium-* components extend shadcn/ui with project-specific styling and behavior. Always check premium-* first before creating new components.

Examples:

- Button
- Card
- Dialog
- Sidebar
- premium-data-table
- premium-stat-card
- premium-empty-state

---

## shared/

Reusable application components.

These may be used by multiple features.

Examples:

- PageContainer
- SectionHeader
- StatCard
- EmptyState

---

## Feature Components

Feature-specific components belong inside dedicated folders.

Example:

```
components/
  dashboard/
  authentication/
  organizations/
  projects/
```

A component should begin inside its feature.

Move it into `shared/` only after genuine reuse is established.

Avoid premature abstractions.

---

# Route Groups

Use App Router Route Groups to organize layouts.

Example

```
app/
  (auth)/
  (dashboard)/
  (marketing)/
```

Route Groups organize layouts without affecting public URLs.

---

# Providers

Global providers belong inside:

```
src/providers/
```

Examples:

- ThemeProvider
- AuthProvider
- QueryProvider
- AnimationsProvider (`providers/animations-provider.tsx`)

Root layout should remain lightweight.

Compose providers rather than nesting application logic inside `layout.tsx`.

---

# Configuration

Application configuration belongs inside:

```
src/config/
```

Examples:

- navigation.ts
- site.ts
- permissions.ts
- feature-flags.ts

Avoid hardcoding configuration inside components.

---

# Component Rules

Default to Server Components.

Only use Client Components when required.

Allowed reasons:

- useState
- useEffect
- Event handlers
- Browser APIs
- Third-party client libraries (e.g., Framer Motion via AnimationsProvider)

Never convert a component into a Client Component unless necessary.

---

# Business Logic

Business logic belongs inside:

- Server Actions
- Hooks
- Utilities

Never inside UI Components.

---

# Forms

Always use:

- React Hook Form
- Zod

Forms should never contain database logic.

---

# Database Rules

Always use Prisma.

Never:

- Write raw SQL unless necessary
- Duplicate queries
- Query directly from UI

Use transactions whenever multiple related operations occur.

---

# Authorization

Every protected action must verify:

- User authentication
- Organization ownership
- Resource ownership
- Required permissions

Never trust client-side authorization.

---

# Error Handling

Always:

- Catch expected errors
- Log unexpected errors
- Return user-friendly messages

Never expose:

- Stack traces
- Internal database errors
- Secrets

---

# Loading States

Every asynchronous feature should provide:

- Loading state
- Empty state
- Error state
- Success feedback

---

# Performance

Prefer:

- Server Components
- Streaming
- Suspense
- Lazy loading where appropriate

Avoid unnecessary:

- Client Components
- Re-renders
- Duplicate requests

---

# File Organization

One file should have one responsibility.

Target:

- 200–300 lines maximum

Split large files into:

- Components
- Hooks
- Utilities

---

# Reusability

Before creating:

- Component
- Hook
- Utility
- Server Action

Always check whether one already exists.

Check premium-* components first, then shadcn/ui, then shared/, then feature-specific.

Prefer extension over duplication.

---

# Naming Conventions

## Directories

Use:

- kebab-case

Example

```
dashboard-layout/
```

---

## Files

Use:

- kebab-case

Example

```
page-container.tsx
```

---

## Components

Use:

- PascalCase

Example

```
PageContainer
```

---

## Hooks

Use:

- camelCase beginning with `use`

Example

```
useOrganizations()
```

---

## Server Actions

Use:

- verbNoun

Examples

```
createClient
updateProject
deleteTask
```

---

## Types

Use:

- PascalCase

Examples

```
Client
Organization
```

---

## Constants

Use:

- UPPER_SNAKE_CASE

Example

```
MAX_UPLOAD_SIZE
```

---

## Routes

Use:

- lowercase

---

# Imports

Prefer absolute imports.

Example

```ts
import { Button } from "@/components/ui/button";
import { PremiumDataTable } from "@/components/ui/premium-data-table";
```

Avoid long relative imports.

---

# Styling

Use:

- Tailwind CSS
- shadcn/ui
- Premium-* components
- CSS variables for colors (never hardcoded hex)
- Design system tokens from `design/09_DESIGN_TOKENS.md`

Avoid:

- Inline styles
- Custom CSS unless necessary

---

# Accessibility

Always include:

- Labels
- Keyboard navigation
- Focus states
- ARIA attributes when required

---

# Security

Never:

- Trust client input
- Expose secrets
- Store secrets on the frontend
- Skip validation
- Skip authorization

Always validate on the server.

---

# Environment Variables

Never hardcode:

- API Keys
- Secrets
- Database URLs

Use environment variables only.

---

# Dependency Policy

Before adding any dependency, ask:

- Can native browser APIs solve this?
- Can Next.js already solve this?
- Can shadcn/ui or premium-* components solve this?
- Is the package actively maintained?
- Is it worth the additional maintenance cost?

Avoid duplicate libraries.

Prefer lightweight dependencies.

Document major dependency decisions with an ADR.

---

# Architecture Decision Records (ADR)

Significant architectural decisions require an ADR.

Store ADRs in:

```
docs/adr/
```

Examples:

- Authentication strategy
- Multi-tenancy design
- Storage provider
- Major refactors
- Database architecture

Minor implementation details do not require ADRs.

---

# AI Development Workflow

For the full development workflow, see:

```
context/ai-interactions/workflow.md
```

---

# AI Instructions

Before generating code:

1. Search for existing implementations (including premium-* components).
2. Reuse components whenever possible.
3. Follow established project patterns.
4. Keep architecture consistent.
5. Explain architectural decisions when introducing new patterns.
6. Never duplicate functionality.
7. Never generate prototype code.

---

# Never

Never:

- Use `any`
- Ignore TypeScript errors
- Leave TODO comments
- Leave console.log statements
- Duplicate business logic
- Hardcode secrets
- Skip validation
- Skip authorization
- Skip testing
- Mix UI and business logic

---

# Always

Always:

- Write readable code
- Prefer composition
- Keep files focused
- Follow project conventions
- Write reusable components
- Validate all inputs
- Test business logic
- Review generated code before completion

---

# Definition of Done

A feature is complete only when:

- Requirements satisfied
- TypeScript has zero errors
- Lint passes
- Build passes
- Manual testing completed
- Unit tests completed (where applicable)
- Playwright verification completed (where applicable)
- Cleanup completed
- Code review completed
- Documentation updated
- Feature marked complete
- Git committed
