# AI Agency OS Project Structure

Version: 2.0
Last Updated: 2026-07-12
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
design/
docs/
prisma/
public/
scripts/
src/
```

---

# Context

Contains AI workflow, feature specifications, research, standards, templates, and design context.

Never place application code here.

```
context/
├── ai-interactions/
│   ├── project-rules.md
│   └── workflow.md
├── commands/
├── cleanup/
├── features/
├── fixes/
├── research/
├── standards/
├── templates/
└── _archive/
```

---

# Design

Contains the design system documentation. Source of truth for all UI decisions.

```
design/
├── 01_DESIGN_BIBLE.md
├── 02_COMPONENT_SYSTEM.md
├── 03_DEVELOPMENT_WORKFLOW.md
├── 04_PAGE_BLUEPRINTS.md
├── 05_ANIMATIONS_AND_MOTION.md
├── 06_QA_CHECKLIST.md
├── 07_UI_INVENTORY.md
├── 08_FEATURE_ROADMAP.md
├── 09_DESIGN_TOKENS.md
├── 10_CONTENT_GUIDELINES.md
├── 11_ACCESSIBILITY_GUIDELINES.md
├── 12_RESPONSIVE_GUIDELINES.md
├── 13_ICONOGRAPHY.md
├── 14_DATA_VISUALIZATION.md
├── 15_AI_EXPERIENCE_GUIDELINES.md
├── 16_MICROCOPY_GUIDELINES.md
├── 17_DESIGN_DECISIONS.md
├── CHANGELOG.md
└── README.md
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
- ADRs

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
├── app/
├── components/
├── config/
├── hooks/
├── lib/
├── providers/
├── types/
└── middleware.ts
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

# components/

Contains reusable UI components.

Structure:

```
components/
├── ui/           # shadcn/ui primitives + premium-* components
├── layout/       # Sidebar, navigation, layout components
├── shared/       # Reusable application components
└── dashboard/    # Dashboard-specific components
```

## ui/

shadcn/ui primitives and premium-* components.

Premium-* components are project-specific enhanced UI primitives that extend shadcn/ui.

Do not modify shadcn/ui primitives unless necessary.

Premium-* components may be extended for project needs.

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
- PageContainer
- SectionHeader
- StatCard
- DashboardGrid

---

## dashboard/

Dashboard-specific components.

Examples:

- DashboardHero
- KpiCards
- QuickActions
- ActivityCard
- AiInsightsCard

---

# config/

Configuration files.

Examples:

- Navigation
- Sidebar
- Roles
- Feature flags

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
├── validations/
├── services/
├── utils/
└── animations.ts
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
- auth.config.ts
- actions.ts

---

## lib/services/

External integrations.

Examples:

- OpenAI
- Anthropic
- GitHub API
- Stripe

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

## lib/animations.ts

Animation tokens and variants used with Framer Motion.

Contains:

- Duration scale
- Easing curves
- Stagger configurations
- Page entrance variants
- Component animation presets

---

# providers/

React Context Providers.

Structure:

```
providers/
├── ThemeProvider.tsx
├── SessionProvider.tsx
├── QueryProvider.tsx
└── animations-provider.tsx
```

Root layout should remain lightweight.

Compose providers rather than nesting application logic inside `layout.tsx`.

---

# types/

Shared TypeScript types.

Never duplicate interfaces.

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
2. Check `components/ui/premium-*.tsx` for existing premium components.
3. Follow this structure exactly.
4. Reuse existing folders.
5. Do not invent new architecture.
6. Explain any deviation before implementing it.
