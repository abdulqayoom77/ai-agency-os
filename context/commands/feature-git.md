# Feature Git

Complete the Git lifecycle for the active feature.

## Purpose

This command handles everything after `/feature complete` has marked the feature done.

It prepares the feature for merge while requiring user approval before every irreversible action.

## Prerequisites

Before continuing, confirm:

- `/feature complete` has finished successfully
- `npm run lint` passes
- `npm run build` passes
- Documentation updated

If any prerequisite is incomplete, stop and explain what remains.

## Instructions

### Step 1 — Repository Status

```bash
git status
```

Summarize:
- Current branch
- Modified files
- New files
- Deleted files
- Untracked files

### Step 2 — Commit Preparation

Generate:
- Conventional Commit message
- Short commit description

Example:

```
feat(auth): implement authentication system
```

Wait for user approval.

### Step 3 — Commit

Prepare commands:

```bash
git add .
git commit -m "<commit message>"
```

Do not commit automatically. Wait for user confirmation.

### Step 4 — Push

```bash
git push origin <current-branch>
```

Wait for confirmation.

### Step 5 — Pull Request

Generate:

**Title**: Conventional Commit style.

**Description**:
- Summary
- Changes
- Verification (lint, build, test)
- Screenshots (if UI changed)
- Related issues

Wait for the user to create the Pull Request.

### Step 6 — Merge

After the Pull Request is merged:

1. Delete the feature branch (local + remote):

```bash
git branch -d <feature-branch>
git push origin --delete <feature-branch>
```

2. Switch to `develop`:

```bash
git checkout develop
git pull origin develop
```

Wait for confirmation.

### Step 7 — Post-Merge

1. Update `context/current-feature.md`:
   - Mark feature → Complete.
   - Add to history.

2. Read `docs/roadmap.md`.
   - Identify the next incomplete feature.
   - Recommend:

```
/feature plan <next-feature>
```

3. Do not begin implementation automatically.

## Rules

- Never commit automatically.
- Never push automatically.
- Never merge automatically.
- Never delete branches automatically.
- Always stop for approval before irreversible actions.

## Expected Output

Guide the user through each Git phase one step at a time.

Do not skip phases. Do not assume success.
