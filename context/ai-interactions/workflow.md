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
/cleanup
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

Confirm:

- Requirements complete
- UI reviewed
- Tests passing
- Documentation updated
- Ready for production

---

## 8. Git

Use feature branches.

Workflow:

```
develop → feature/* → develop → main
```

Every merge should be reviewed.

Delete merged feature branches.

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
