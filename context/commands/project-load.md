# Project Load

Initialize the AI Agency OS project before starting any work.

## Purpose

This command ensures every AI session begins with the complete project context loaded.

The AI must understand the architecture, standards, workflow, design system, roadmap, and current feature before performing any task.

## Instructions

Before responding to any implementation request, read and follow these documents in order:

1. `context/ai-interactions/project-rules.md`
2. `context/ai-interactions/workflow.md`
3. `context/standards/architecture.md`
4. `context/standards/project-structure.md`
5. `context/standards/ai-workflow.md`
6. `context/standards/testing-standards.md`
7. `design/README.md` (to understand design system structure)
9. `docs/roadmap.md`
10. `context/current-feature.md`
11. `CHANGELOG.md`

After loading them:

- Summarize the current project state.
- Identify the active feature from `context/current-feature.md`.
- Confirm the next incomplete task.
- Follow the documented workflow.
- Do not start a different feature.
- Do not modify documentation unless required by the workflow.
- Wait for the user's instruction.

## Expected Output

Return a brief summary including:

- Current project phase
- Active feature
- Progress status
- Next task
- Confirmation that project standards, workflow, and design system are loaded

Do not generate code during this command.
