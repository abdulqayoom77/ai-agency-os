# AI Agency OS Development Workflow

Version: 2.1
Last Updated: 2026-07-12
Status: Active

---

# Purpose

This document is the single source of truth for all development activity.

Every feature follows this workflow. Standards and design documents are reference material — this document defines how work progresses.

---

# Command Sequence

Every feature follows this order. Each command has exactly one responsibility.

```
/project load          Initialize AI session with full context
       ↓
/feature plan          Create the feature specification
       ↓
/feature review        Review spec, validate architecture, generate task list
       ↓
/feature start         Execute the implementation plan
       ↓
/feature continue      Resume interrupted work (optional)
       ↓
/feature verify        Run feature-level quality gates only
       ↓
/repo review           Review the full repository for issues
       ↓
/repo cleanup          Only if issues found — implement approved items
       ↓
/feature complete      Mark feature done, update status
       ↓
/feature git           Branch, commit, PR, merge, post-merge
```

---

# Command Responsibilities

| Command | Does | Does NOT |
|---------|------|----------|
| `/feature plan` | Create or update the feature specification | Modify source code |
| `/feature review` | Validate spec against architecture and design, generate task list | Modify source code |
| `/feature start` | Execute the approved implementation plan | Run quality gates, update docs, git operations |
| `/feature continue` | Resume interrupted implementation | Start a different feature |
| `/feature verify` | TypeScript, lint, build, tests, QA checklist, design check | Repo review, cleanup, documentation, git |
| `/repo review` | Review entire repo for architecture, quality, dead code, duplicates | Modify code |
| `/repo cleanup` | Implement only approved cleanup items from repo review (conditional — only if issues found) | Change behavior, add features, modify code when repo is clean |
| `/feature complete` | Mark feature done, update `current-feature.md` | Quality gates, git operations |
| `/feature git` | Branch, commit, PR, merge preparation, post-merge | Quality gates, code changes |

---

# Phase 1 — Specification

### `/feature plan`

1. Read `docs/roadmap.md` to identify the target feature.
2. Read `context/templates/feature-template.md` for spec structure.
3. Generate the specification inside `context/features/<feature-name>/`.
4. The spec must define:
   - Objective, Business Value, Scope, Dependencies
   - Technical Plan (database, server actions, components)
   - UI / Design References (specific `design/` docs to follow)
   - Validation, Authorization, Testing Plan
   - Acceptance Criteria, Definition of Done, Changelog Entry
5. Update `context/current-feature.md`.
6. Present the spec. Wait for approval.

### `/feature review`

1. Read the feature specification.
2. Load architecture and design context.
3. Validate against:
   - `context/standards/architecture.md`
   - `context/standards/project-structure.md`
   - `context/standards/coding-standards.md`
   - Relevant `design/` documents (based on feature type)
4. Check: reusability, security, dependencies, design compliance.
5. Generate the implementation task list.
6. Present findings. Wait for approval.

---

# Phase 2 — Implementation

### `/feature start`

1. Read the approved task list from `context/current-feature.md`.
2. Implement one task at a time.
3. Follow architecture, coding standards, and design system.
4. Reuse existing components. Keep files focused (200–300 lines).

### `/feature continue`

Resume interrupted implementation from the first incomplete task.

---

# Phase 3 — Verification

### `/feature verify`

Run every gate. All must pass.

| Gate | Command | Pass Criteria |
|------|---------|---------------|
| TypeScript | `npx tsc --noEmit` | Zero type errors |
| Lint | `npm run lint` | Zero errors |
| Build | `npm run build` | Successful build |
| Tests | `npm test` | All tests pass (if applicable) |
| Requirements | Compare to spec | All acceptance criteria satisfied |
| QA Checklist | `design/06_QA_CHECKLIST.md` | All applicable items pass (if UI) |
| Design Consistency | Check against `design/` tokens | Matches design system (if UI) |
| Accessibility | WCAG AA via QA checklist | Keyboard, focus, ARIA (if UI) |

If any gate fails → stop, fix, re-run from the failed gate.

This command verifies the feature only. It does not review the repository, clean up code, or update documentation.

---

# Phase 4 — Repository Review

### `/repo review`

Review the entire repository:

- Architecture compliance
- Project structure compliance
- Dead code, duplicate code
- TODO/FIXME/HACK/console.log
- File sizes (target < 300 lines)
- Design system compliance (if UI changed)
- Lint and build status

Output:

- **Critical Issues** — Must be fixed before completion.
- **Recommended Improvements** — Non-blocking, ask user.
- **Passed Checks** — Everything that meets standards.

Do not modify code during review.

---

# Phase 5 — Cleanup (Conditional)

### `/repo cleanup`

This command is **conditional**. Its behavior depends on the `/repo review` results.

**Case 1 — No Issues Found:**

If `/repo review` reports no critical issues and no recommended improvements, `/repo cleanup` reports:

> Repository is clean. No cleanup required.

No files are modified. Proceed to `/feature complete`.

**Case 2 — Recommended Improvements Only:**

- Present the list of recommended improvements.
- Explain why each improvement is beneficial.
- Wait for user approval before implementing anything.
- Never assume approval.
- Implement only approved items.
- Re-run lint and build after cleanup.

**Case 3 — Critical Issues Found:**

- Present the critical issues report.
- Explain why each issue is critical.
- Require those issues to be fixed before allowing `/feature complete`.
- After fixes are applied, re-run:
  - `/feature verify`
  - `/repo review`
- Continue only when no critical issues remain.

In all cases:

- Follow coding standards.
- Do not change behavior.
- Do not modify unrelated files.

---

# Phase 6 — Documentation & Completion

### `/feature complete`

- Verify documentation is updated (CHANGELOG, feature spec, current-feature.md).
- Mark the feature complete in `context/current-feature.md`.
- Add to history.

---

# Phase 7 — Git

### `/feature git`

1. `git status` — summarize changes.
2. Generate Conventional Commit message. Wait for approval.
3. `git add .` / `git commit` — wait for confirmation.
4. `git push` — wait for confirmation.
5. Generate PR title and description. Wait for user to create PR.
6. After merge: delete branch, switch to `develop`, pull latest.
7. Update `context/current-feature.md` — mark complete, suggest next feature.

Never commit, push, merge, or delete branches automatically.

---

# Definition of Done

A feature is complete only when:

- All requirements implemented
- All acceptance criteria satisfied
- TypeScript has zero errors
- Lint passes
- Build passes
- All tests pass
- QA checklist passes (if UI)
- Repository review completed (no critical issues)
- Cleanup completed (if required)
- Documentation updated
- Feature marked complete in `context/current-feature.md`
- Git committed, pushed, and PR created

---

# Rules

## Always

- Follow architecture.md, coding-standards.md, ui-guidelines.md, testing-standards.md
- Follow this workflow
- Search for existing components before creating
- Reuse before creating new files
- Stop for user approval before irreversible actions

## Never

- Skip planning or specification
- Skip quality gates
- Skip review
- Skip documentation
- Commit, push, merge, or delete branches automatically
- Invent architecture
- Duplicate components or utilities
- Modify unrelated files
- Use `any`
- Skip validation or authorization
- Ignore failing tests

---

# Sprint Retrospective

After every sprint, ask:

- Did AI generate unnecessary code?
- Can anything be reused?
- Are files too large?
- Is architecture still clean?
- Is the feature production ready?
- Would we ship this?
