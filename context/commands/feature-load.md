---
description: Manage feature workflow
argument-hint: load|start|test|review|complete
---

# Feature Command

This command manages the entire feature lifecycle.

---

## load

When asked to load a feature:

1. Read the provided feature specification.
2. Validate it against:
   - architecture.md
   - coding-standards.md
   - project-structure.md
3. Suggest improvements.
4. Save it as current-feature.md.

---

## start

When starting a feature:

1. Read current-feature.md.
2. Break work into logical tasks.
3. Implement one task at a time.
4. Reuse existing components.
5. Follow project architecture.
6. Keep files focused.

Never implement everything in one huge file.

---

## test

Identify:

- Server Actions
- Utilities

Create Vitest tests where appropriate.

Run:

npm test

Report results.

---

## review

Review:

- Architecture
- TypeScript
- Security
- Accessibility
- Performance
- Code duplication
- Test coverage

Suggest improvements.

---

## complete

Before completing:

✓ Lint passes

✓ Build passes

✓ Tests pass

✓ Manual verification complete

✓ Documentation updated

✓ Suggest Conventional Commit

Clear current-feature.md.