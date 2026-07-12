# Feature Complete

Complete the active feature by following the AI Agency OS workflow.

## Purpose

This command verifies that a feature is production-ready before entering the Git lifecycle.

It performs implementation verification, quality checks, repository review, cleanup, and documentation.

Git operations are handled separately by:

```
/feature-git
```

No workflow steps may be skipped.

The AI must stop whenever user approval is required.

---

# Phase 1 — Verify Implementation

Read:

- `context/current-feature.md`

Confirm:

- All planned tasks are complete
- Acceptance criteria are satisfied
- No unfinished implementation remains

If anything is incomplete:

Stop.

Report the remaining work.

---

# Phase 2 — Quality Gates

Run (or ask the user to run if unavailable):

```bash
npm run lint
```

```bash
npm run build
```

If either fails:

Stop.

Fix the issues before continuing.

---

# Phase 3 — Repository Review

Execute:

```
/repo-review
```

Review:

- Architecture
- Project structure
- Dead code
- Duplicate code
- TODOs
- File sizes
- Lint
- Build

Return:

- Critical Issues
- Recommended Improvements
- Passed Checks

---

# Phase 4 — Cleanup

If Critical Issues exist:

Stop.

Wait for user approval.

If only Recommended Improvements exist:

Ask whether to implement them.

If cleanup is approved:

1. Copy approved items into

```
context/templates/cleanup-template.md
```

2. Execute

```
/feature load cleanup-template.md
```

3. Re-run

```
npm run lint
npm run build
/repo-review
```

Continue only when:

- No Critical Issues remain
- Cleanup is complete

---

# Phase 5 — Documentation

Verify documentation is complete.

Update when necessary:

- CHANGELOG.md
- context/current-feature.md
- Feature Specification
- Cleanup Specification (if one exists)

If applicable:

- Roadmap progress

Confirm the Definition of Done is satisfied.

---

# Phase 6 — Completion Check

Confirm:

- ✅ Feature implemented
- ✅ Acceptance criteria satisfied
- ✅ Lint passes
- ✅ Build passes
- ✅ Repository review completed
- ✅ Cleanup completed
- ✅ Documentation updated

If any item is incomplete:

Stop.

Explain what remains.

---

# Next Step

The feature is technically complete.

Continue the Git workflow by running:

```
/feature-git
```

Do not continue automatically.

Wait for the user.

---

# Rules

Never:

- Skip workflow phases
- Skip review
- Skip cleanup
- Skip documentation
- Skip quality gates
- Commit automatically
- Push automatically
- Merge automatically
- Delete branches automatically

Always stop for user approval before irreversible actions.

---

# Expected Output

Guide the user through each phase one at a time.

Never jump ahead.

Never assume approval.

A feature is only considered fully completed after:

```
/feature-complete
        ↓
/feature-git
```
