# Project Detail UI — Feature Spec

## Status
- [ ] In Progress
- [ ] Implemented (pending)
- [x] Completed

## Summary
Enhance the project detail page (`/projects/[id]`) with task management integration, quick status changer, and a summary task list — mirroring the UX patterns established in the Task Module UI Overhaul (v0.18.0).

## Requirements
1. **Quick Status Changer** — Row of pill buttons (Active, Completed, On Hold, Cancelled) with optimistic update + visual feedback. Matches the pattern used on the task detail page.
2. **Task Statistics** — Reuse the shared `TaskStats` component (supports pre-computed counts) to show status breakdown + completion percentage bar. Fetched server-side from DB.
3. **Project Task List** — A card listing the first 10 tasks for the project, with status dots, priority badges, and a "View all" link. Empty state with guidance text. Each row links to `/tasks/[id]`.
4. **Notes** — Already present. No changes needed.

## Implementation
### Files to modify/create
| File | Action |
|------|--------|
| `src/components/tasks/task-stats.tsx` | Extend to accept `{ counts, total }` |
| `src/components/projects/project-task-list.tsx` | **NEW** |
| `src/app/(dashboard)/projects/[projectId]/page.tsx` | Add tasks fetch |
| `src/components/projects/project-detail.tsx` | Add status changer, TaskStats, ProjectTaskList |
| `src/lib/tasks/actions.ts` | Add `getTasksByProject()` |

### Server-side data fetch
- `getProject(projectId)` — existing
- `getClientOptions()` — existing
- `getTasksByProject(projectId)` — new, uses Prisma `where.projectId = projectId`

### Component hierarchy
```
projects/[projectId]/page.tsx (server)
  └─ ProjectDetail (client)
       ├─ Status changer (inline in project-detail.tsx)
       ├─ TaskStats (pre-computed counts)
       ├─ ProjectTaskList (card with 10 tasks)
       └─ NoteList (existing, unchanged)
```

## Out of Scope
- Per-project task creation (no scope creep)
- Task assignment to project (project already assigned via `projectId` on tasks)

## Verification
- [ ] `npx next build` — clean, 0 errors
- [ ] `npm run lint` — 0 errors (existing `<img>` warnings only)
- [ ] Project detail page renders task stats with real data
- [ ] Status changer updates project status with optimistic UI
- [ ] Task list shows tasks linked to the project
- [ ] Empty state renders when no tasks exist
- [ ] Click on a task navigates to `/tasks/[id]`
