# Feature Specification

Version: 2.0
Status: Draft

---

# Projects

Implement a full Projects module for managing client projects.

---

# Objective

Currently, users can manage clients but have no way to track projects. Projects bridge the gap between clients and tasks — they let users organize work, set deadlines, track budgets, and collaborate. This feature follows the same patterns established by the Clients module.

---

# User Story

As a user,

I want to create and manage projects for my clients,

So that I can track progress, deadlines, and deliverables in one place.

---

# Business Value

- Completes Phase 3 — Core Modules on the roadmap (Projects is the next Core Module)
- Unlocks the Tasks feature (tasks belong to projects)
- Gives agencies visibility into active, completed, and on-hold work
- Follows established Clients pattern — low risk, high reuse
- Navigation already has Projects entry (currently `comingSoon: true`)

---

# Functional Requirements

- CRUD operations for projects
- Projects are scoped to the authenticated user
- Projects can optionally be linked to a client
- Status management (Active, Completed, On Hold, Cancelled)
- Project list page with search and status filter
- Project detail page with profile, edit, delete
- Delete uses soft-delete pattern (matching Clients)
- Toast notifications for create, edit, delete
- Empty state when no projects exist
- Filter results show appropriate empty state

---

# Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Performance | Server Actions, no client-side data fetching |
| Security | Authorization checks on every action (user owns resource) |
| Accessibility | WCAG AA — keyboard nav, focus states, ARIA labels |
| Responsiveness | Mobile-first, tables scroll horizontally on mobile |

---

# Technical Requirements

## Database

New model: `Project` with fields:
- id (String, cuid, @id)
- name (String)
- description (String?, optional)
- status (ProjectStatus enum, default ACTIVE)
- clientId (String?, optional, relation to Client)
- userId (String, relation to User)
- deletedAt (DateTime?, for soft-delete)
- createdAt (DateTime, @default(now()))
- updatedAt (DateTime, @updatedAt)

New enum: `ProjectStatus { ACTIVE, COMPLETED, ON_HOLD, CANCELLED }`

Indexes on: userId, status, clientId, name

## Server Actions
- `getProjects()` — list all projects for user
- `getProject(id)` — get single project with ownership check
- `createProject(prevState, formData)` — create with validation
- `updateProject(id, prevState, formData)` — update with ownership check
- `deleteProject(id)` — soft-delete with ownership check

## Validation
Zod schemas in `lib/validations/project.ts`:
- `createProjectSchema` — name (min 2, max 100), description (max 2000, optional), status (default ACTIVE), clientId (optional)
- `updateProjectSchema` — all fields optional
- `ProjectData` type — matches the Prisma model shape

## Authorization
- All actions verify `session.user.id`
- Read/update/delete verify resource ownership (userId matches session)
- Same pattern as `getAuthenticatedUserId()` in clients/actions.ts

## Routing
- `app/(dashboard)/projects/page.tsx` — list page (Server Component wrapping Client Components)
- `app/(dashboard)/projects/[projectId]/page.tsx` — detail page (Server Component)

---

# UI Requirements

## Pages

### /projects — Project List

Per `design/04_PAGE_BLUEPRINTS.md`:

```
┌─────────────────────────────────────────────────────┐
│ Projects                           [New Project]    │
│ 4 projects · 2 active                              │
│                                                      │
│ [🔍 Filter projects...] [all] [active] [other statuses] │
│                                                      │
│ ── ACTIVE ────────────────────────────────────────── │
│ ┌──────────────────────┐ ┌──────────────────────┐   │
│ │ ▬ Website Redesign   │ │ ▬ Mobile App MVP     │   │
│ │ [AC] Acme Corp       │ │ [TS] TechStart       │   │
│ │ ████████░░ 18/24 75% │ │ ████░░░░░░ 9/20 45%  │   │
│ │ 👥2  📅Mar 15        │ │ 👥2  📅Apr 20        │   │
│ └──────────────────────┘ └──────────────────────┘   │
│                                                      │
│ ── OTHER ─────────────────────────────────────────── │
│ ┌─────────────────────────────────────────────────┐ │
│ │ [DS] Brand Guidelines  DSP · Feb 28  ████░ 90%  │ │
│ │ [AC] E-commerce        AC  · Jan 30  ████░ 100% │ │
│ └─────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

- Uses `p-8 max-w-[1400px] space-y-6` container pattern
- PageHeader with title "Projects" and "New Project" button
- Stats row: "4 projects · 2 active" (total and active count)
- Search input + status filter tabs (All, Active, Completed, On Hold, Cancelled)
- **Active projects** displayed as featured cards in `grid-cols-1 md:grid-cols-2 gap-4`
  - Each card has: color accent bar (`h-1` gradient), project name, client avatar + name, progress bar with task count, meta row (team count placeholder, due date placeholder)
  - Cards hover: `hover:shadow-md` with `transition-all duration-200`
- **Other projects** (completed, on hold, cancelled) displayed as compact list rows
  - Each row shows: client avatar + initials, project name, client name abbreviation, due date, progress bar, status badge, arrow icon
  - Rows hover: `hover:bg-muted/30`, arrow fades in
- Empty state when user has no projects
- Empty state when filters return no results

### /projects/[projectId] — Project Detail
- Back navigation link to /projects
- Project name as page title with status badge
- Client info row (avatar + client name)
- Status, dates metadata
- Description section
- Edit button opens Dialog with ProjectForm
- Delete button with ConfirmDialog
- Toast feedback for create/edit/delete

## Components

| Component | Location | Type |
|-----------|----------|------|
| ProjectList | `components/projects/project-list.tsx` | Client ("use client") |
| ProjectCard | `components/projects/project-card.tsx` | Client |
| ProjectRow | `components/projects/project-row.tsx` | Client |
| ProjectDetail | `components/projects/project-detail.tsx` | Client |
| ProjectForm | `components/projects/project-form.tsx` | Client |
| StatusBadge | `components/projects/project-status-badge.tsx` | — |
| PageHeader (Reuse) | `components/shared/page-header.tsx` | — |
| EmptyState (Reuse) | `components/shared/empty-state.tsx` | — |
| ConfirmDialog (Reuse) | `components/shared/confirm-dialog.tsx` | — |
| Alert (Reuse) | `components/shared/alert.tsx` | — |
| Card (Reuse) | `components/ui/card.tsx` | — |
| Avatar (Reuse) | `components/ui/avatar.tsx` | — |
| Dialog (Reuse) | `components/ui/dialog.tsx` | — |
| Button (Reuse) | `components/ui/button.tsx` | — |
| Input (Reuse) | `components/ui/input.tsx` | — |
| Textarea (Reuse) | `components/ui/textarea.tsx` | — |
| Select (Reuse) | `components/ui/select.tsx` | — |
| Sparkline (Reuse) | `components/shared/sparkline.tsx` | — |

## States
- Loading: Button loading states on form submission
- Empty: EmptyState component for no projects / no filter results
- Error: Alert component for form/server errors, toast for action feedback
- Success: Toast on create/edit/delete

## Responsive
- Active project cards stack to single column on mobile (< 768px)
- Filters stack vertically on mobile
- Form dialogs are full-width on mobile

---

# Database Changes

## New Tables

```prisma
enum ProjectStatus {
  ACTIVE
  COMPLETED
  ON_HOLD
  CANCELLED
}

model Project {
  id          String         @id @default(cuid())
  name        String
  description String?
  status      ProjectStatus  @default(ACTIVE)
  clientId    String?
  client      Client?        @relation(fields: [clientId], references: [id], onDelete: SetNull)
  userId      String
  user        User           @relation(fields: [userId], references: [id], onDelete: Cascade)
  deletedAt   DateTime?
  createdAt   DateTime       @default(now())
  updatedAt   DateTime       @updatedAt

  @@index([userId])
  @@index([status])
  @@index([clientId])
  @@index([name])
}
```

## Modified Tables
- `Client` — add `projects Project[]` relation

## Migration Required? Yes — `prisma migrate dev`

---

# API / Server Actions

```
getProjects()
getProject(id: string)
createProject(prevState, formData)
updateProject(id: string, prevState, formData)
deleteProject(id: string)
```

---

# Validation

Zod schemas in `lib/validations/project.ts`:
- `createProjectSchema` — name: min 2, max 100; description: max 2000 optional; status: enum default ACTIVE; clientId: optional string
- `updateProjectSchema` — all fields optional
- `ProjectData` type — flattened, matches Prisma shape

---

# Authorization

| Action | Rule |
|--------|------|
| Create | Authenticated user |
| Read | Authenticated user, owns project |
| Update | Authenticated user, owns project |
| Delete | Authenticated user, owns project |

---

# Testing Plan

- Manual: CRUD flow, search/filter, error states, toast feedback
- Vitest: Server action logic once testing infrastructure is set up
- Playwright: Not planned for this phase

---

# Acceptance Criteria

- [ ] Projects appear in sidebar navigation (no longer `comingSoon`)
- [ ] User can create a project with name, description, status, and optional client
- [ ] User can view a list of all projects with search and status filter
- [ ] Active projects displayed as featured cards with accent bar, progress, client info
- [ ] Non-active projects displayed as compact list rows with status badge
- [ ] Cards have hover:shadow-md transition
- [ ] Row hover shows arrow icon
- [ ] User can view a project detail page
- [ ] User can update a project
- [ ] User can delete a project (soft-delete)
- [ ] Toast notifications for create, edit, delete
- [ ] Empty state when no projects
- [ ] Empty state when filters return no results
- [ ] Proper error handling and loading states
- [ ] Authorization — users cannot access other users' projects
- [ ] TypeScript: zero errors
- [ ] Lint: zero errors
- [ ] Build: successful
- [ ] Responsive: cards stack to single column on mobile

---

# Risks

- Forgetting to add the `projects` relation to the `Client` model in the migration
- Minor: navigation already has Projects with `comingSoon: true` — just need to remove that flag

---

# Future Enhancements

- Project budgeting / billing
- Project timeline / Gantt chart
- Project team members
- File attachments per project
- AI-powered project summaries

---

# Definition of Done

- All acceptance criteria satisfied
- Lint passes
- Build passes
- Documentation updated
- Ready for production

---

# Changelog Entry

```
## v0.6.0 — Projects

### Added
- Project model with status enum (ACTIVE, COMPLETED, ON_HOLD, CANCELLED)
- Projects relation on Client model
- Server actions: getProjects, getProject, createProject, updateProject, deleteProject
- Project list page at /projects with card-based layout (active cards + compact list rows)
- ProjectCard component with accent bar, progress bar, client info, meta row
- ProjectRow component for non-active projects with status badge
- Project detail page at /projects/[projectId]
- Project form (create/edit) with Dialog
- Navigation entry for Projects (no longer comingSoon)
- Toast notifications for project actions

### Changed
- Client model now has projects relation
- Navigation "Projects" item is now active
```
