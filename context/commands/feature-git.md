# Feature Git

Complete the Git lifecycle for the active feature.

## Purpose

This command handles everything after implementation, review, cleanup, and documentation are complete.

It prepares the feature for merge while requiring user approval before every irreversible action.

---

# Prerequisites

Before continuing, confirm:

- `/feature-complete` has finished successfully
- Repository review completed
- Cleanup completed (if required)
- Documentation updated
- `npm run lint` passes
- `npm run build` passes

If any prerequisite is incomplete:

Stop.

Explain what remains.

---

# Phase 1 — Repository Status

Run:

```bash
git status
```

Summarize:

- Current branch
- Modified files
- New files
- Deleted files
- Untracked files

---

# Phase 2 — Commit Preparation

Generate:

- Conventional Commit message
- Short commit description

Example:

```
feat(auth): implement authentication system
```

or

```
docs: improve architecture and workflow
```

Wait for user approval.

---

# Phase 3 — Commit

Prepare commands:

```bash
git add .
git commit -m "<commit message>"
```

Do not commit automatically.

Wait for the user to confirm the commit succeeded.

---

# Phase 4 — Push

Prepare:

```bash
git push origin <current-branch>
```

Wait for confirmation.

---

# Phase 5 — Pull Request

Generate:

## Title

A concise Conventional Commit style title.

## Description

Include:

### Summary

Describe the completed feature.

### Changes

List the major additions and modifications.

### Verification

- ✅ npm run lint
- ✅ npm run build

### Notes

Mention any required manual setup or follow-up work.

Wait for the user to create the Pull Request.

---

# Phase 6 — Merge

After the Pull Request is merged:

Guide the user through:

```bash
git checkout main
git pull origin main
git branch -d <feature-branch>
git push origin --delete <feature-branch>
```

If working directly from `develop`, adapt the commands accordingly.

Wait for confirmation.

---

# Phase 7 — Project State

Update:

- `context/current-feature.md`

Mark:

- Current feature → Complete

Read:

- `docs/roadmap.md`

Identify:

- Next incomplete feature

Recommend:

```
/feature-load <next-feature>.md
```

Do not begin implementation automatically.

---

# Rules

Never:

- Commit automatically
- Push automatically
- Merge automatically
- Delete branches automatically

Always stop for approval before irreversible actions.

---

# Expected Output

Guide the user through each Git phase one step at a time.

Do not skip phases.

Do not assume success.

The feature is not considered fully complete until Git, merge, and project state updates are finished.