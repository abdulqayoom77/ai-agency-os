# Feature Continue

Continue working on the active feature.

## Purpose

Resume the current feature exactly where it stopped.

Do not start a different feature.

## Instructions

Before responding:

1. Confirm `/project load` has already been executed for this session.
2. Read `context/current-feature.md`.
3. Determine:
   - Current feature
   - Current phase
   - First incomplete task
4. Continue only that task.
5. Follow:
   - `context/standards/architecture.md`
   - `context/standards/project-structure.md`
   - `context/standards/coding-standards.md`
   - `context/standards/ui-guidelines.md`
   - `context/ai-interactions/workflow.md`
6. For UI work, load the relevant `design/` documents based on the feature type.

## Rules

- Do not skip workflow phases.
- Do not modify `docs/roadmap.md`.
- Do not modify `CHANGELOG.md`.
- Do not update `context/current-feature.md` until `/feature complete`.
- Do not begin another feature.
- Reuse existing components before creating new ones.
- Follow all architecture and coding standards.

## Expected Output

Return:

- Active feature
- Current workflow phase
- Next task

If implementation has already started, continue from the first unfinished task.
