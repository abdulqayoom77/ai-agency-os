# Feature Specification

Version: 1.0
Status: Draft

---

# Tasks

---

# Objective

Users can manage clients and projects but have no way to track individual tasks. Tasks bridge the gap between projects and daily work — they let users break down projects into actionable items, track progress per project, and organize work via a kanban board.

---

# User Story

As a user,

I want to create, organize, and track tasks within my projects,

So that I can manage daily work, see what's in progress, and know what's blocking completion.

---

# Business Value

- Completes Phase 3 — Core Modules (Tasks is the 3rd Core Module)
- Unlocks kanban-based workflow visualization
- Gives each project a task breakdown (the Project spec has progress placeholder)
- Follows established Clients/Projects patterns — low risk, high reuse
- Navigation already has Tasks entry (currently `comingSoon: true`)

---

# Functional Requirements

- CRUD operations for tasks
- Tasks belong to a project (required)
- Tasks are scoped to the authenticated user
- Status management via kanban columns (TODO, IN_PROGRESS, REVIEW, DONE)
- Priority levels (URGENT, HIGH, MEDIUM, LOW)
- Optional due date per task
- Kanban board view at `/tasks` with 4 columns
- Task detail page at `/tasks/[taskId]`
- Create/edit via modal form
- Delete uses soft-delete pattern (matching Clients/Projects)
- Toast notifications for create, edit, delete
- Empty state per kanban column
- Filter/search tasks on the kanban board

---

# Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Performance | Server Actions, no client-side data fetching |
| Security | Authorization checks on every action (user owns resource) |
| Accessibility | WCAG AA — keyboard nav, focus states, ARIA labels |
| Responsiveness | Kanban stacks to 2 columns at md, 1 column on mobile |

---

# Technical Requirements

## Database

New model: `Task` with fields:
- id (String, cuid, @id)
- title (String)
- description (String?, optional)
- status (TaskStatus enum, default TODO)
- priority (TaskPriority enum, default MEDIUM)
- dueDate (DateTime?, optional)
- projectId (String, required, relation to Project)
- userId (String, relation to User)
- deletedAt (DateTime?, for soft-delete)
- createdAt (DateTime, @default(now()))
- updatedAt (DateTime, @updatedAt)

New enums:
- `TaskStatus { TODO, IN_PROGRESS, REVIEW, DONE }`
- `TaskPriority { URGENT, HIGH, MEDIUM, LOW }`

Indexes on: userId, projectId, status, priority, dueDate

## Server Actions

- `getTasks()` — list all tasks for user, optionally filter by project
- `getTask(id)` — get single task with ownership check
- `createTask(prevState, formData)` — create with validation
- `updateTask(id, prevState, formData)` — update with ownership check
- `updateTaskStatus(id, status)` — kanban drag-and-drop status change
- `deleteTask(id)` — soft-delete with ownership check

## Validation

Zod schemas in `lib/validations/task.ts`:
- `createTaskSchema` — title (min 2, max 200), description (max 2000 optional), status (default TODO), priority (default MEDIUM), dueDate (optional ISO date), projectId (required string)
- `updateTaskSchema` — all fields optional
- `updateTaskStatusSchema` — status required
- `TaskData` type — matches Prisma model shape with project relation

## Authorization

- All actions verify `session.user.id`
- Read/update/delete verify resource ownership (userId matches session)
- Same `getAuthenticatedUserId()` pattern as Clients/Projects

## Routing

- `app/(dashboard)/tasks/page.tsx` — kanban board (Server Component wrapping Client Components)
- `app/(dashboard)/tasks/[taskId]/page.tsx` — detail page (Server Component)

---

# UI Requirements

## Pages

### /tasks — Kanban Board

Per `design/04_PAGE_BLUEPRINTS.md`:

```
┌─────────────────────────────────────────────────────────┐
│ Tasks                               [AI Sort] [New Task]│
│ 6 tasks · 5 open                                       │
│                                                         │
│ [🔍 Filter tasks...]                                   │
│                                                         │
│ ┌──────────┐ ┌──────────┐ ┌────────┐ ┌────────┐       │
│ │ ● To Do  │ │ ● In Prog│ │ ●Review│ │ ● Done │       │
│ │ 2        │ │ 2        │ │ 1      │ │ 1      │       │
│ ├──────────┤ ├──────────┤ ├────────┤ ├────────┤       │
│ │ [Card]   │ │ [Card]   │ │ [Card] │ │ [Card] │       │
│ │ [Card]   │ │ [Card]   │ │        │ │        │       │
│ │          │ │          │ │        │ │        │       │
│ └──────────┘ └──────────┘ └────────┘ └────────┘       │
└─────────────────────────────────────────────────────────┘
```

- PageHeader with title "Tasks", "AI Sort" button (decorative), "New Task" button
- Stats row: "6 tasks · 5 open"
- Search/filter input
- Kanban grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5`

### Kanban Columns

| Column | Status | Dot Color |
|--------|--------|-----------|
| To Do | `TODO` | `bg-zinc-400` |
| In Progress | `IN_PROGRESS` | `bg-blue-500` |
| Review | `REVIEW` | `bg-amber-500` |
| Done | `DONE` | `bg-emerald-500` |

### Kanban Card

Per `design/02_COMPONENT_SYSTEM.md`:

```
┌─────────────────────────────┐
│ URGENT                    ⠿ │  Priority label + grip handle
│                              │
│ Design homepage wireframes   │  Title (text-[13px] font-medium)
│ Website Redesign             │  Project name
│                              │
│ Subtasks  3/5                │  Subtask progress
│ █████░░░░░                   │  Progress bar (h-1)
│                              │
│ [AC] Mar 10            💬 2 │  Avatar + due date + comments
└─────────────────────────────┘
```

- Priority label: `text-[10px] uppercase font-semibold` with semantic colors
  - URGENT: `text-rose-500`
  - HIGH: `text-amber-500`
  - MEDIUM: `text-blue-500`
  - LOW: `text-muted-foreground`
- Title: `text-[13px] font-medium text-foreground`
- Project name: `text-xs text-muted-foreground`
- Progress bar: `h-1` with animated fill
- Meta row: avatar (24px), due date, comment count
- Card padding: `p-4`, card spacing: `space-y-2.5`
- Column min-height: `min-h-[200px]`
- Hover: shadow elevation increase
- Drag handle: `GripVertical` icon (visible on hover)

### /tasks/[taskId] — Task Detail

Per `design/04_PAGE_BLUEPRINTS.md`:

```
┌─────────────────────────────────────────────┐
│ ← Back to Tasks           [Edit] [Delete]   │
│                                              │
│ Design homepage wireframes                   │
│ URGENT · Website Redesign · Assigned to AC   │
│                                              │
│ ┌──────────────┐  ┌──────────────┐          │
│ │ Subtasks 3/5 │  │ Details       │          │
│ │ ☐ Subtask 1  │  │ Due: Mar 10   │          │
│ │ ☐ Subtask 2  │  │ Priority: High│          │
│ │ ☐ Subtask 3  │  │ Status: In Prg│          │
│ │ ☐ Subtask 4  │  │              │          │
│ │ ☐ Subtask 5  │  │              │          │
│ └──────────────┘  └──────────────┘          │
│                                              │
│ Comments (2)                                 │
│ [Comment input]                              │
└─────────────────────────────────────────────┘
```

### Modal Form Fields

| Field | Type | Required |
|-------|------|----------|
| Title | text | Yes |
| Description | textarea | No |
| Project | select (from user's projects) | Yes |
| Status | select | No (default TODO) |
| Priority | select | No (default MEDIUM) |
| Due Date | date | No |

## Components

| Component | Location | Type |
|-----------|----------|------|
| KanbanBoard | `components/tasks/kanban-board.tsx` | Client |
| KanbanColumn | `components/tasks/kanban-column.tsx` | Client |
| KanbanCard | `components/tasks/kanban-card.tsx` | Client |
| TaskForm | `components/tasks/task-form.tsx` | Client |
| TaskDetail | `components/tasks/task-detail.tsx` | Client |
| TaskPriorityBadge | `components/tasks/task-priority-badge.tsx` | — |
| TaskStatusDot | `components/tasks/task-status-dot.tsx` | — |

**Reused from shared:**
- PageHeader, EmptyState, ConfirmDialog, Alert, FormField
- Card, Button, Input, Textarea, Select, Dialog from ui/

## States

- Loading: Button loading states on form submission
- Empty: Per-column empty state ("No tasks") for kanban columns with 0 tasks
- Error: Alert component for form/server errors, toast for action feedback
- Success: Toast on create/edit/delete

## Responsive

| Breakpoint | Kanban Columns |
|-----------|----------------|
| < 768px | Single column (all columns stack vertically) |
| 768px - 1024px | 2 columns |
| > 1024px | Full 4-column kanban |

---

# Database Changes

## New Tables

```prisma
enum TaskStatus {
  TODO
  IN_PROGRESS
  REVIEW
  DONE
}

enum TaskPriority {
  URGENT
  HIGH
  MEDIUM
  LOW
}

model Task {
  id          String         @id @default(cuid())
  title       String
  description String?
  status      TaskStatus     @default(TODO)
  priority    TaskPriority   @default(MEDIUM)
  dueDate     DateTime?
  projectId   String
  project     Project        @relation(fields: [projectId], references: [id], onDelete: Cascade)
  userId      String
  user        User           @relation(fields: [userId], references: [id], onDelete: Cascade)
  deletedAt   DateTime?
  createdAt   DateTime       @default(now())
  updatedAt   DateTime       @updatedAt

  @@index([userId])
  @@index([projectId])
  @@index([status])
  @@index([priority])
  @@index([dueDate])
}
```

## Modified Tables
- `Project` — add `tasks Task[]` relation

## Migration Required? Yes — `prisma migrate dev`

---

# API / Server Actions

```
getTasks()
getTask(id: string)
createTask(prevState, formData)
updateTask(id: string, prevState, formData)
updateTaskStatus(id: string, status: TaskStatus)
deleteTask(id: string)
```

---

# Validation

Zod schemas in `lib/validations/task.ts`:
- `createTaskSchema` — title: min 2, max 200; description: max 2000 optional; status: enum default TODO; priority: enum default MEDIUM; dueDate: optional ISO string; projectId: required string
- `updateTaskSchema` — all fields optional
- `updateTaskStatusSchema` — status required (enum)
- `TaskData` type — flattened with project relation

---

# Authorization

| Action | Rule |
|--------|------|
| Create | Authenticated user |
| Read | Authenticated user, owns task |
| Update | Authenticated user, owns task |
| Update Status | Authenticated user, owns task |
| Delete | Authenticated user, owns task |

---

# Testing Plan

- Manual: CRUD flow, kanban column navigation, drag-and-drop (status update), search/filter, error states, toast feedback
- Vitest: Server action logic once testing infrastructure is set up
- Playwright: Not planned for this phase

---

# Acceptance Criteria

- [ ] Tasks appear in sidebar navigation (no longer `comingSoon`)
- [ ] User can create a task with title, description, project, status, priority, and optional due date
- [ ] User can view the kanban board with 4 columns (TODO, IN_PROGRESS, REVIEW, DONE)
- [ ] Tasks are grouped by status into their respective kanban columns
- [ ] Each kanban column shows a task count
- [ ] Kanban cards display: priority label, title, project name, due date
- [ ] Cards have hover: shadow elevation increase
- [ ] Per-column empty state when no tasks in a status
- [ ] User can view a task detail page
- [ ] User can update a task
- [ ] User can change task status (kanban column change)
- [ ] User can delete a task (soft-delete)
- [ ] Toast notifications for create, edit, delete
- [ ] Empty state when no tasks exist at all
- [ ] Search/filter on the kanban board
- [ ] Proper error handling and loading states
- [ ] Authorization — users cannot access other users' tasks
- [ ] TypeScript: zero errors
- [ ] Lint: zero errors
- [ ] Build: successful
- [ ] Responsive: kanban stacks to 2 columns at md, 1 column on mobile

---

# Risks

- Kanban drag-and-drop is complex — MVP can implement status change via dropdown or button instead of drag
- The Projects model needs a `tasks` relation added
- Navigation already has Tasks with `comingSoon: true` — just need to remove that flag

---

# Future Enhancements

- Drag-and-drop between kanban columns
- Subtasks per task
- Comments per task
- Task attachments
- AI Sort (prioritize tasks by deadline, project, etc.)
- Task templates
- Recurring tasks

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
## v0.7.0 — Tasks

### Added
- Task model with TaskStatus and TaskPriority enums
- Tasks relation on Project model
- Kanban board view at /tasks with 4 columns (TODO, IN_PROGRESS, REVIEW, DONE)
- KanbanColumn component with task count and per-column empty state
- KanbanCard component with priority label, title, project name, due date
- Task detail page at /tasks/[taskId]
- Task form (create/edit) with Dialog
- Server actions: getTasks, getTask, createTask, updateTask, updateTaskStatus, deleteTask
- Navigation entry for Tasks (no longer comingSoon)
- Toast notifications for task actions

### Changed
- Project model now has tasks relation
- Navigation "Tasks" item is now active
```
