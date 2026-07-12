# Feature Review

Validate the feature specification against architecture and design standards.

## Purpose

This command reviews the feature spec, loads relevant architecture and design context, and produces an implementation task list.

## Prerequisites

- `/feature plan` completed and spec approved.
- `context/current-feature.md` updated with the active feature.

## Instructions

1. Read `context/current-feature.md` to identify the active feature.
2. Read the feature specification from `context/features/<name>/<name>.md`.
3. Load architecture and design context:
   - `context/standards/architecture.md`
   - `context/standards/project-structure.md`
   - `context/standards/coding-standards.md`
   - Determine which `design/` documents apply based on feature type.
   - Load the relevant `design/` documents.

4. Validate the spec against:

### Architecture Check
- Does the spec follow architecture.md layer responsibilities?
- Are server actions and database queries correctly separated?
- Are new components placed in the right folders?
- Is the component type (Server vs Client) correct?
- Does the spec avoid unnecessary dependencies?

### Design Check (if UI involved)
- Does the spec reference the correct design documents?
- Are premium-* components considered before custom components?
- Does the spec follow the design system tokens?
- Is responsive behavior defined?
- Are empty states, loading states, error states, and toasts included?

### Reusability Check
- Which existing components can be reused?
- Are there duplicate utilities or actions to consolidate?

### Security Check
- Is authorization defined for every action?
- Is validation specified for every input?
- Are soft-delete conventions followed?

### Dependency Check
- Does the spec need new npm packages?
- Can the requirement be solved with existing dependencies?

5. Generate the implementation task list as a numbered checklist.
6. Present findings and task list to the user.
7. Update `context/current-feature.md` with:

```
Phase: Review
Status: Approved
Tasks: [count]
```

## Rules

- Do not modify source code.
- Do not begin implementation.
- Stop after presenting the review and task list.
- Wait for user approval.

## Next Step

After review is approved, run:

```
/feature start
```
