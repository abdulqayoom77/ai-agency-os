# Client Detail UI — Feature Spec

## Status
- [ ] In Progress
- [ ] Implemented (pending)
- [x] Completed

## Summary
Enhance the client detail page (`/clients/[clientId]`) with quick status changer, projects list, and task summary — mirroring the patterns from Task Module UI Overhaul (v0.18.0) and Project Detail UI (v0.19.0).

## Requirements
1. **Quick Status Changer** — Row of pill buttons (Active, Inactive, Lead) with optimistic update + visual feedback.
2. **Projects Card** — Lists all non-deleted projects for this client with status badges and links to `/projects/[id]`.
3. **Tasks Summary** — Aggregate tasks from client's projects, showing count by status.
4. **Empty states** for projects and tasks.

## Implementation
### Files to modify/create
| File | Action |
|------|--------|
| `src/lib/clients/actions.ts` | Added `getClientWithRelations()` + `updateClientStatus()` |
| `src/components/clients/client-project-list.tsx` | **NEW** — projects list card |
| `src/components/clients/client-task-summary.tsx` | **NEW** — tasks summary card |
| `src/components/clients/client-detail.tsx` | Updated with status changer, projects, tasks |
| `src/app/(dashboard)/clients/[clientId]/page.tsx` | Fetch relations via `getClientWithRelations()` |

### Server-side data fetch
- `getClientWithRelations(clientId)` — single Prisma query with `projects.tasks` included
- `updateClientStatus(clientId, status)` — lightweight status-only update

### Component hierarchy
```
clients/[clientId]/page.tsx (server)
  └─ ClientDetail (client)
       ├─ Status changer (inline pills)
       ├─ Contact information (existing, unchanged)
       ├─ Notes (existing, unchanged)
       ├─ Metadata (existing, unchanged)
       ├─ ClientTaskSummary (extracted component)
       └─ ClientProjectList (extracted component)
```

## Out of Scope
- Per-client task creation
- Task assignment from client detail
- Activity timeline

## Verification
- [ ] `npx next build` — clean, 0 errors
- [ ] `npm run lint` — 0 errors
- [ ] Status changer updates client status with optimistic UI
- [ ] Projects list shows projects with status badges
- [ ] Empty states render when no projects/tasks
- [ ] Click project navigates to `/projects/[id]`
