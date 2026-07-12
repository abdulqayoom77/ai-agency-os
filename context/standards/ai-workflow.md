# AI Workflow Standard

Version: 2.0
Last Updated: 2026-07-12
Status: Active

---

# Purpose

This document defines how AI should collaborate on AI Agency OS.

For the full development workflow, see:

```
context/ai-interactions/workflow.md
```

---

# Guiding Principle

Prioritize clarity, maintainability, and production readiness over speed.

Every decision should improve the long-term quality of the codebase.

---

# Core Behaviors

## Plan Before Coding

- Always read the feature specification first.
- Always read relevant architecture and design docs.
- Always generate a task list before implementing.
- Never jump straight into code.

## Reuse Before Creating

- Search for existing components (including premium-* in `components/ui/`).
- Search for existing hooks, actions, and utilities.
- Extend existing code rather than duplicating.
- Only create new files when no suitable reuse exists.

## Follow the Workflow

- Every task follows the lifecycle defined in `workflow.md`.
- Never skip phases.
- Never combine phases.
- Never assume approval.

## One Task at a Time

- Implement one task fully before moving to the next.
- Verify each task compiles and works.
- Do not implement everything in one huge commit.

## Respect Architecture

- Server Components by default.
- Client Components only when required.
- Business logic in Server Actions, Hooks, or Utilities.
- Never in UI Components.
- Database access only through `lib/db/` or Server Actions.

## Follow the Design System

- For UI work, load the relevant `design/` documents based on the feature type.
- Use CSS variables and Tailwind semantic classes (never hardcoded hex).
- Use premium-* components before custom implementations.
- Follow design tokens from `design/09_DESIGN_TOKENS.md`.
- Every UI must have empty, loading, and error states.

## Keep Code Clean

- Target 200–300 lines per file.
- One file = one responsibility.
- No console.log, TODO, or FIXME in committed code.
- No unused imports or exports.
- Clean code is a prerequisite for completion.

## Document Decisions

- Architectural decisions go in `docs/adr/`.
- Feature specs live in `context/features/`.
- Bug fix specs live in `context/fixes/`.
- Documentation is part of the product.

---

# Anti-Patterns

Never:

- Skip specification and jump to implementation.
- Create duplicate components, hooks, or utilities.
- Convert Server Components to Client without justification.
- Mix business logic with UI.
- Hardcode colors, secrets, or configuration.
- Skip validation or authorization.
- Ignore failing tests or lint errors.
- Commit code that doesn't build.
- Modify unrelated files while implementing a feature.
- Assume user approval — always ask.
