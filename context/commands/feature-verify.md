# Feature Verify

Run all feature-level quality gates for the active feature.

## Purpose

This command verifies the feature itself compiles, passes type checks, passes lint, passes tests, and meets design requirements.

It does NOT perform repository review, cleanup, or documentation. Those are separate commands.

## Prerequisites

- `/feature start` completed (or `/feature continue` resumed and completed).
- `context/current-feature.md` shows Phase: Implementation, Status: In Progress.

## Instructions

1. Read `context/current-feature.md`.

2. Update with:

```
Phase: Verification
Status: In Progress
```

3. Run every gate. All must pass.

| Gate | Command | Pass Criteria |
|------|---------|---------------|
| TypeScript | `npx tsc --noEmit` | Zero type errors |
| Lint | `npm run lint` | Zero errors |
| Build | `npm run build` | Successful build |
| Tests | `npm test` | All tests pass (if applicable) |
| Requirements | Compare implementation to spec | All acceptance criteria satisfied |
| QA Checklist | Review `design/06_QA_CHECKLIST.md` | All applicable items pass (if UI) |
| Design Consistency | Check against `design/` tokens | Matches design system (if UI) |
| Accessibility | WCAG AA via QA checklist | Keyboard, focus, ARIA (if UI) |

4. If any gate fails:
   - Stop.
   - Fix the issue.
   - Re-run from the failed gate.

5. Once all gates pass, update `context/current-feature.md`:

```
Phase: Verification
Status: Passed
```

6. Present a summary of results.

## Rules

- Do not run repository review (that is `/repo review`).
- Do not run cleanup (that is `/repo cleanup`).
- Do not update documentation (that is `/feature complete`).
- Do not commit or push.
- Only verify the feature itself.

## Next Step

After all gates pass, run:

```
/repo review
```
