# AI Agency OS Project Structure

Version: 1.0
Last Updated: 2026-07-11
Status: Active

---

# Purpose

This document defines the official folder structure for AI Agency OS.

AI should never create new top-level folders unless explicitly instructed.

Always follow this structure.

---

# Root Directory

```
context/
docs/
prisma/
public/
scripts/
src/
```

---

# Context

Contains AI workflow, feature specifications, research, standards, and prompts.

Never place application code here.

```
context/
├── ai-interaction/
├── commands/
├── features/
├── fixes/
├── research/
├── standards/
└── templates/
```

---

# Docs

Contains documentation for developers.

Examples:

- Vision
- PRD
- Roadmap
- Architecture diagrams
- Audit reports

Never place source code here.

---

# Prisma

Contains:

- schema.prisma
- migrations
- seed scripts

Only database-related files belong here.

---

# Public

Contains static assets.

Examples:

- Images
- Icons
- Logos
- Fonts

---

# Scripts

Contains development scripts.

Examples:

- Seed database
- Reset database
- Delete demo users
- Migration helpers

---

# Source

All application code belongs inside src.

```
src/
```

---

# app/

Contains:

- Routes
- Layouts
- Pages
- Loading UI
- Error UI

Never place reusable business logic here.

---

# actions/

Contains Server Actions.

Examples:

- createClient
- updateProject
- deleteTask

Rules:

- One responsibility
- Validate input
- Check authorization
- Call database layer

---

# components/

Contains reusable UI components.

Structure:

```
components/
├── ui/
├── layout/
├── shared/
├── forms/
└── features/
```

## ui/

Only shadcn/ui components.

Do not modify unless necessary.

---

## layout/

Application layout.

Examples:

- Sidebar
- Navbar
- Footer
- Breadcrumbs

---

## shared/

Reusable components.

Examples:

- EmptyState
- SearchBar
- ConfirmDialog
- LoadingSpinner

---

## forms/

Reusable form components.

Examples:

- TextInput
- SelectField
- DatePicker

---

## features/

Feature-specific components.

Example:

```
components/features/projects/
```

---

# hooks/

Contains reusable React hooks.

Naming:

```
useProjects.ts
useClients.ts
```

Never place business logic that belongs inside Server Actions.

---

# lib/

Core application utilities.

Structure:

```
lib/
├── auth/
├── db/
├── email/
├── rate-limit/
├── storage/
├── utils/
└── validations/
```

---

## lib/db/

Database access only.

Contains:

- Prisma client
- Queries
- Transactions

Never access Prisma outside this folder or Server Actions.

---

## lib/auth/

Authentication utilities.

Examples:

- auth.ts
- session.ts
- permissions.ts

---

## lib/email/

Email functionality.

Examples:

- Resend
- Email templates
- Verification emails

---

## lib/storage/

Cloudflare R2 integration.

Examples:

- Upload
- Delete
- Signed URLs

---

## lib/rate-limit/

Upstash rate limiting.

---

## lib/utils/

Pure utility functions.

Examples:

- formatDate
- slugify
- debounce

Utilities should never depend on React.

---

## lib/validations/

Zod schemas.

Examples:

- ClientSchema
- ProjectSchema
- LoginSchema

---

# providers/

React Context Providers.

Examples:

- ThemeProvider
- SessionProvider

---

# services/

External integrations.

Examples:

- OpenAI
- Anthropic
- GitHub API
- Stripe

---

# config/

Configuration files.

Examples:

- Navigation
- Sidebar
- Roles
- Feature flags

---

# constants/

Application constants.

Examples:

- Roles
- Statuses
- Limits

Use UPPER_SNAKE_CASE.

---

# types/

Shared TypeScript types.

Never duplicate interfaces.

---

# styles/

Global styling only.

Examples:

- globals.css

Avoid custom CSS whenever possible.

Use Tailwind.

---

# Naming Rules

Folders:

kebab-case

Files:

kebab-case

Components:

PascalCase

Hooks:

camelCase beginning with use

Server Actions:

verbNoun

Examples:

createClient

deleteProject

archiveTask

---

# Never

Never create folders named:

- helpers
- common
- misc
- temp
- random
- new
- old

Without explicit approval.

---

# AI Instructions

Before creating any file:

1. Check whether a similar file already exists.
2. Follow this structure exactly.
3. Reuse existing folders.
4. Do not invent new architecture.
5. Explain any deviation before implementing it.