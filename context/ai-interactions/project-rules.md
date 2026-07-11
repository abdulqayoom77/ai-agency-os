# AI Agency OS Project Rules

These rules apply to every feature.

---

## Always

- Follow architecture.md
- Follow coding-standards.md
- Follow ui-guidelines.md
- Follow testing-standards.md
- Follow git-workflow.md

---

## Never

- Invent architecture
- Duplicate components
- Duplicate utilities
- Use `any`
- Skip validation
- Skip authorization
- Ignore failing tests
- Return soft-deleted records (deletedAt !== null) unless explicitly requested

---

## Before Writing Code

Always search for:

- Existing components
- Existing hooks
- Existing actions
- Existing utilities

Reuse before creating new files.

---

## Feature Completion

A feature is complete only when:

- Requirements met
- Tests pass
- Build passes
- Lint passes
- Manual testing complete
- Documentation updated

---

## Soft Delete Convention

Models with `deletedAt` field follow these rules:

- **Queries**: Always filter `WHERE deletedAt IS NULL` unless explicitly including deleted records
- **Deletes**: Set `deletedAt = new Date()` instead of removing the row
- **Updates**: Only update non-deleted records (`WHERE deletedAt IS NULL`)
- **URL access**: Return 404 for soft-deleted records
- **Future modules**: Projects, Tasks, Notes, etc. must follow the same pattern