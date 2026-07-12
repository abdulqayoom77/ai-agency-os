# AI Agency OS Git Workflow

Version: 1.0
Last Updated: 2026-07-11
Status: Active

---

# Purpose

Define a consistent Git workflow for all development.

Every feature should be tracked, reviewed, and committed following the same process.

---

# Branch Strategy

Never work directly on main.

Every feature gets its own branch.

Examples:

feature/authentication

feature/client-management

feature/dashboard

fix/github-oauth

refactor/sidebar

---

# Feature Workflow

GitHub Issue

↓

Feature Branch

↓

Research

↓

Feature Specification

↓

Implementation

↓

Testing

↓

Review

↓

Cleanup

↓

Commit

↓

Pull Request

↓

Merge

---

# Commit Messages

Use Conventional Commits.

Examples

feat: add client management

fix: resolve github oauth redirect

refactor: simplify sidebar layout

docs: update architecture

test: add unit tests for create client action

chore: update dependencies

---

# Pull Requests

Every Pull Request should include:

- Summary
- Changes made
- Testing completed
- Screenshots (UI changes)
- Related issue

---

# Before Commit

Run:

npm run lint

npm run build

npm test

Fix all errors before committing.

---

# Before Merge

Verify:

- Feature requirements complete
- Code reviewed
- Tests passing
- Documentation updated

---

# AI Instructions

Before completing any feature:

1. Verify current branch.
2. Ensure feature follows architecture.
3. Ensure tests pass.
4. Ensure lint passes.
5. Suggest an appropriate Conventional Commit message.
6. Remind developer to open a Pull Request.

---

# Never

Never:

- Commit directly to main
- Push broken code
- Ignore failing tests
- Skip documentation updates
