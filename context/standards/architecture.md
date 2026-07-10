# AI Agency OS Architecture

Version: 1.0
Last Updated: 2026-07-11
Status: Active

---

# Overview

AI Agency OS is a production-ready, multi-tenant SaaS application built with modern web technologies and AI-assisted development.

The application must prioritize:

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

## Backend

- Next.js Server Actions
- Prisma ORM
- PostgreSQL (Neon)

## Authentication

- Auth.js v5

## Storage

- Cloudflare R2

## Email

- Resend

## Rate Limiting

- Upstash Redis

## Validation

- Zod

## Forms

- React Hook Form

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
├── app/                    # Routes & layouts
│
├── actions/                # Server Actions
│
├── components/
│   ├── ui/                 # shadcn components
│   ├── layout/             # Navbar, Sidebar, Footer
│   ├── shared/             # Shared reusable components
│   ├── forms/              # Form components
│   └── features/           # Feature-specific components
│
├── hooks/
│
├── lib/
│   ├── auth/
│   ├── db/
│   ├── validations/
│   ├── utils/
│   └── services/
│
├── providers/
│
├── config/
│
├── constants/
│
├── types/
│
├── styles/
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
- Authorization
- Validation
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

All schemas should use Zod.

Validation happens on:

- Client
- Server

---

# Component Rules

Default to Server Components.

Only use Client Components when required.

Allowed reasons:

- useState
- useEffect
- Event handlers
- Browser APIs
- Third-party client libraries

Never convert a component to Client unless necessary.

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

Every async feature should provide:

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
- Duplicate API calls

---

# File Organization

One file should have one responsibility.

Target:

200–300 lines maximum.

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
- Action

Always check whether one already exists.

Prefer extension over duplication.

---

# Naming Conventions

## Components

PascalCase

Example

```
ClientCard.tsx
```

---

## Hooks

camelCase beginning with use

Example

```
useClients.ts
```

---

## Server Actions

verbNoun

Examples

```
createClient
updateProject
deleteTask
archiveCollection
```

---

## Types

PascalCase

Examples

```
Client
Project
Task
```

---

## Constants

UPPER_SNAKE_CASE

Example

```
MAX_FILE_SIZE
```

---

# Imports

Prefer absolute imports.

Example

```ts
import { Button } from "@/components/ui/button";
```

Avoid long relative imports.

---

# Styling

Use:

- Tailwind CSS
- shadcn/ui

Avoid:

- Inline styles
- Custom CSS unless necessary

---

# Accessibility

Always include:

- Labels
- Keyboard navigation
- Focus states
- ARIA attributes when needed

---

# Security

Never:

- Trust client input
- Expose secrets
- Store secrets in frontend
- Skip validation
- Skip authorization

Always validate on the server.

---

# Environment Variables

Never hardcode:

- API Keys
- Database URLs
- Secrets

Use environment variables only.

---

# AI Development Workflow

Every feature follows this workflow:

Research

↓

Specification

↓

Review Specification

↓

Implementation

↓

Manual Testing

↓

Unit Testing

↓

Playwright Testing

↓

Code Review

↓

Cleanup

↓

Feature Complete

↓

Git Commit

---

# AI Instructions

Before generating code:

1. Search for existing implementations.
2. Reuse components whenever possible.
3. Follow established project patterns.
4. Keep architecture consistent.
5. Explain architectural decisions if introducing a new pattern.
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
- Skip tests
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
- Test new business logic
- Review generated code before completion

---

# Definition of Done

A feature is complete only when:

- Requirements are satisfied
- TypeScript has zero errors
- Lint passes
- Unit tests pass
- Manual testing completed
- Playwright verification completed (when applicable)
- Code review completed
- Documentation updated
- Feature marked complete
- Git committed