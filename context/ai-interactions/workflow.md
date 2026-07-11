# AI Agency OS Development Workflow

## Purpose

This document defines the standard development workflow for AI Agency OS.

Every feature, bug fix, refactor, and cleanup should follow this process to maintain consistency, quality, and long-term maintainability.

---

# Development Lifecycle

Every task follows the same lifecycle:

```
Idea → Specification → Planning → Review → Implementation → Verification → Cleanup → Completion → Git
```

---

# Feature Workflow

## 1. Create Feature Specification

Create a specification inside:

```
context/features/
```

Example:

```
context/features/authentication/authentication.md
```

The specification should define:

- Objective
- User Stories
- Functional Requirements
- Technical Requirements
- UI Requirements
- Database Changes
- Authorization
- Validation
- Testing Plan
- Acceptance Criteria

---

## 2. Load Feature

```
/feature load feature-name.md
```

Always use **Plan Mode**.

Never build immediately.

---

## 3. Review the Plan

Before implementation verify:

- Architecture
- Folder structure
- Reusability
- Component boundaries
- Server vs Client Components
- Database design
- Security implications

Only proceed after the implementation plan is approved.

---

## 4. Build

Implement only the approved plan.

Avoid changing unrelated code.

---

## 5. Verify

Every completed feature must pass:

- `npm run lint`
- `npm run build`

Fix all issues before continuing.

---

## 6. Cleanup

Run:

```
/repo-cleanup
```

Review the generated audit.

Only approve meaningful improvements.

Create a cleanup specification from the approved items.

Implement cleanup using the same workflow as any other feature.

---

## 7. Complete

Run:

```
/feature complete
```

The completion process must follow this sequence.

### Step 1 — Verification

Confirm:

- Requirements implemented
- UI reviewed
- Documentation updated

Run:

- npm run lint
- npm run build

If either fails:

Stop.

Fix the issues before continuing.

---

### Step 2 — Repository Review

Run:

```
/repo-review
```

The review must check:

- Architecture
- Project structure
- Dead code
- Duplicate code
- TODOs
- File sizes
- Lint
- Build

---

### Step 3 — Review Findings

If Critical Issues exist:

- Stop.
- Present the report.
- Wait for user approval before making changes.

If only Recommended Improvements exist:

- Present them.
- Ask whether they should be implemented.
- Never assume.

---

### Step 4 — Reverification

If any fixes were applied:

Run again:

- npm run lint
- npm run build
- /repo-review

Continue only when no Critical Issues remain.

---

### Step 5 — Documentation

Update:

- CHANGELOG.md
- current-feature.md
- Feature status

Confirm the feature satisfies the Definition of Done.

---

### Step 6 — Prepare Git

Generate:

- Conventional Commit message
- git status verification
- git add .
- git commit
- git push

Do not commit automatically.

Wait for user approval.

---

### Step 7 — Pull Request

Prepare:

- PR title
- PR description
- Verification checklist

Wait for the user to create or approve the PR.

---

### Step 8 — Merge

After merge:

- Delete the feature branch
- Switch to main
- Pull latest changes
- Confirm repository is clean

---

### Step 9 — Next Feature

Only after the current feature is fully merged may AI begin planning the next roadmap feature.

AI must never skip any step.

---

# Git Workflow

Every completed feature follows this process:

1. Run:

```
/repo-review
```

Review the repository and fix all critical issues.

---

2. Run:

```
/repo-cleanup
```

Approve only meaningful improvements.

If cleanup is required:

- Copy approved items into:

```
context/templates/cleanup-template.md
```

- Then execute:

```
/feature load cleanup-template.md
```

Implement cleanup before continuing.

---

3. Run:

```
/feature complete
```

Verify:

- Requirements complete
- Lint passes
- Build passes
- Documentation updated
- Ready for production

---

4. Create a feature branch

Example:

```
feature/authentication
```

---

5. Commit using Conventional Commits

Example:

```
feat(auth): implement authentication
```

---

6. Push branch

---

7. Open Pull Request

AI should generate:

- PR title
- PR description
- Verification summary

---

8. Review PR

Ensure:

- No unresolved comments
- Checks pass
- Ready to merge

---

9. Merge

Merge into `develop`.

When a release is complete:

```
develop → main
```

---

10. Delete merged branch

Both:

- Local
- Remote

---

11. Update documentation

Update:

- CHANGELOG.md
- current-feature.md
- roadmap progress (if applicable)

---

12. Start next feature

Return to:

```
/feature load
```

for the next roadmap item.

---

# AI Collaboration Rules

AI is an engineering assistant.

AI should:

- Explain decisions.
- Plan before coding.
- Prefer reusable code.
- Respect project architecture.
- Avoid unnecessary abstractions.
- Avoid generating prototype code.

AI should never:

- Skip planning.
- Ignore architecture.
- Duplicate components.
- Introduce unnecessary dependencies.
- Modify unrelated files.

---

# Definition of Done

A feature is complete only when:

- Requirements implemented
- Lint passes
- Build passes
- Cleanup completed
- Documentation updated
- Ready for production

---

# Sprint Retrospective

After every sprint ask:

- Did AI generate unnecessary code?
- Can anything be reused?
- Are files too large?
- Is architecture still clean?
- Is the feature production ready?
- Would we ship this?

---

# Documentation

Every architectural decision should be documented in:

```
docs/adr/
```

Every completed feature should have:

- Feature Specification
- Cleanup Specification (if needed)

Documentation is treated as part of the product.
