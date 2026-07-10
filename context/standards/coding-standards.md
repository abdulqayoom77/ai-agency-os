# AI Agency OS Coding Standards

Version: 1.0
Last Updated: 2026-07-11
Status: Active

---

# Purpose

These standards define how code should be written throughout AI Agency OS.

Every generated file must follow these standards.

---

# General Principles

Always write:

- Readable code
- Predictable code
- Maintainable code
- Production-ready code

Optimize for humans first.

---

# TypeScript

Always use TypeScript.

Never use:

- any
- ts-ignore
- ts-nocheck

Prefer:

- interfaces for object contracts
- types for unions and utility types

Always type:

- function parameters
- return values
- props
- hooks

---

# Components

Components should have one responsibility.

Prefer:

- Server Components

Only use Client Components when necessary.

Never combine:

- UI
- Database
- Business Logic

inside one component.

---

# Props

Always destructure props.

Good

```tsx
function ClientCard({ client }: Props) {}
```

Avoid

```tsx
function ClientCard(props: Props) {}
```

---

# Server Actions

Every Server Action should:

- Validate input
- Verify authorization
- Handle errors
- Return predictable responses

Never:

- Trust client data
- Skip validation

---

# Validation

Always use Zod.

Validate:

- Forms
- Server Actions
- API inputs

Never rely on frontend validation only.

---

# Error Handling

Always use:

try/catch

Expected errors should return friendly messages.

Unexpected errors should be logged.

Never expose:

- Stack traces
- Database errors
- Internal implementation

---

# Async Code

Prefer:

async/await

Avoid promise chains.

Good

```ts
await createProject()
```

Avoid

```ts
createProject().then(...)
```

---

# Naming

Components

PascalCase

Example

ClientCard.tsx

---

Hooks

camelCase

Example

useProjects.ts

---

Server Actions

verbNoun

Examples

createClient

updateTask

deleteProject

---

Constants

UPPER_SNAKE_CASE

---

Booleans

Should begin with:

is

has

can

Example

isAdmin

hasAccess

canEdit

---

Functions

Verb first.

Examples

fetchClients

archiveProject

createTask

---

Files

Use kebab-case.

Good

client-card.tsx

---

Comments

Write comments only when explaining:

- Why

Not

- What

Avoid obvious comments.

---

Imports

Prefer absolute imports.

Good

```ts
import { Button } from "@/components/ui/button";
```

---

Code Duplication

Before writing new code:

Search for:

- Components
- Hooks
- Utilities
- Actions

Reuse existing code whenever possible.

---

React Hooks

Keep hooks focused.

One responsibility per hook.

---

Styling

Use:

Tailwind

shadcn/ui

Avoid:

Inline styles

Custom CSS unless required.

---

Forms

Always use:

React Hook Form

Zod

---

State Management

Prefer:

Server Components

React State

Context

Only introduce Zustand if the complexity justifies it.

---

Accessibility

Every interactive element should include:

- Keyboard support
- Focus states
- Labels

---

Performance

Avoid:

- unnecessary re-renders
- duplicated fetching
- unnecessary client components

Prefer memoization only when needed.

---

File Length

Target

200–300 lines.

Refactor larger files.

---

Testing

Business logic should be testable.

Create Vitest tests for:

- utilities
- server actions

Use Playwright for:

- critical user flows

---

Security

Never:

- expose secrets
- trust client input
- skip authorization

Always validate permissions.

---

Logging

Remove:

console.log

before feature completion.

Use structured logging when required.

---

Definition of Good Code

Good code is:

- Simple
- Typed
- Tested
- Secure
- Reusable
- Consistent

---

AI Instructions

Before generating code:

1. Search existing implementation.
2. Reuse existing code.
3. Keep files focused.
4. Follow project architecture.
5. Explain deviations.
6. Never invent new coding patterns without justification.