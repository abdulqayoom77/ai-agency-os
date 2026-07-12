# Repository Cleanup

Implement cleanup based on `/repo review` results.

## Purpose

This command responds to the findings of `/repo review`. It does not always perform cleanup — only when issues are found.

## Prerequisites

- `/repo review` completed.

## Instructions

Read the `/repo review` results and respond based on what was found.

---

### Case 1 — No Issues Found

If `/repo review` reports:

- No critical issues
- No recommended improvements

Then report:

> Repository is clean. No cleanup required.

No files are modified. Proceed to `/feature complete`.

---

### Case 2 — Recommended Improvements Only

If `/repo review` reports only recommended improvements (no critical issues):

1. Present the list of recommended improvements.
2. Explain why each improvement is beneficial.
3. Wait for user approval before implementing anything.
4. Never assume approval.
5. If approved, implement each approved item:
   - Follow `context/standards/coding-standards.md`.
   - Do not change behavior.
   - Do not modify unrelated files.
6. After implementation, run:

```bash
npm run lint
npm run build
```

7. If either fails, fix and re-run.
8. Present a summary of changes made.

---

### Case 3 — Critical Issues Found

If `/repo review` reports critical issues:

1. Present the critical issues report.
2. Explain why each issue is critical.
3. These issues **must** be fixed before `/feature complete` is allowed.
4. Implement fixes for all critical issues.
5. After fixes are applied, re-run:
   - `/feature verify`
   - `/repo review`
6. Continue only when no critical issues remain.

---

## Rules

- Do not implement unapproved items.
- Do not change behavior.
- Do not modify unrelated files.
- Do not commit automatically.
- Do not skip the approval step for recommended improvements.

## Next Step

After cleanup is complete (or if no cleanup was needed), run:

```
/feature complete
```
