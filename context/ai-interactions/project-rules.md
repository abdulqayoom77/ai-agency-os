# AI Agency OS Project Rules

These rules apply to every feature.

---

## Always

- Follow `context/standards/architecture.md`
- Follow `context/standards/coding-standards.md`
- Follow `context/standards/ui-guidelines.md`
- Follow `context/standards/testing-standards.md`
- Follow `context/ai-interactions/workflow.md`
- For UI work, load the relevant `design/` documents based on the feature type
- Use premium-* components before custom implementations
- Use CSS variables and Tailwind semantic classes for colors (never hardcoded hex)
- Follow design system tokens from `design/09_DESIGN_TOKENS.md`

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
- Hardcode colors (always use CSS variables or Tailwind classes)
- Skip loading design context for UI work

---

## Before Writing Code

Always search for:

- Existing components (including premium-* in `components/ui/`)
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
- Design review passed (if UI)

---

## Soft Delete Convention

Models with `deletedAt` field follow these rules:

- **Queries**: Always filter `WHERE deletedAt IS NULL` unless explicitly including deleted records
- **Deletes**: Set `deletedAt = new Date()` instead of removing the row
- **Updates**: Only update non-deleted records (`WHERE deletedAt IS NULL`)
- **URL access**: Return 404 for soft-deleted records
- **Future modules**: Projects, Tasks, Notes, etc. must follow the same pattern
