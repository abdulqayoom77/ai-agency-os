# Feature Specification

Version: 2.0
Status: Complete

---

# Task Module UI Overhaul

---

# Objective

The task module is functional but visually empty. The kanban board lacks at-a-glance info and filtering. The detail page needs more density and context. This overhaul fills both pages with meaningful content — stat cards, priority filters, overdue warnings, quick status actions, and related tasks.

---

# User Story

As a user,

I want the task board to show me what's going on at a glance and the detail page to give me full context without feeling empty,

So that I can manage my workflow efficiently.

---

# Business Value

- Fills empty whitespace with actionable content
- Reduces clicks — quick status change, priority filters
- Overdue highlighting creates urgency
- Related tasks provide project context

---

# Functional Requirements

### Kanban Board (`/tasks`)
- Status stat cards (To Do, In Progress, Review, Done) with counts
- Completion percentage bar
- Priority filter tabs (All, Urgent, High, Medium, Low)
- Overdue task highlighting (red border on past-due cards)

### Task Detail (`/tasks/[id]`)
- Quick status changer button row
- Overdue warning banner
- Related tasks sidebar (other tasks in same project)
- Existing: breadcrumbs, edit/delete, description, details, timeline

---

# Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Performance | 1 new server action (getTasksByProject), rest is client-side |
| Accessibility | Filter tabs keyboard navigable, ARIA labels |
| Responsiveness | Stat cards stack on mobile, sidebar below on mobile |

---

# Technical Requirements

## Database

No changes.

## Server Actions

- New: `getTasksByProject(projectId)` — returns tasks for related tasks sidebar
- Reuses: `getTasks`, `getTask`, `createTask`, `updateTask`, `updateTaskStatus`, `deleteTask`

## Components

| Component | Change |
|-----------|--------|
| `kanban-board.tsx` | Add stat cards, completion bar, priority filter tabs |
| `kanban-card.tsx` | Add overdue styling (red border) |
| `task-detail.tsx` | Add quick status changer, overdue banner, related tasks sidebar |
| `task-stats.tsx` | **New** — stat cards component |
| `task-priority-filter.tsx` | **New** — priority filter tabs |
| `task-related.tsx` | **New** — related tasks sidebar |

---

# UI Requirements

## Kanban Board — Enhanced Layout

```
┌─────────────────────────────────────────────────────────────┐
│ Tasks                                                        │
│ Track work across projects with a kanban board.              │
│                                                              │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐  ┌──────────────────┐  │
│ │ 2    │ │ 3    │ │ 1    │ │ 4    │  │ ████████░░ 67%   │  │
│ │ To Do│ │ Prog │ │ Rev  │ │ Done │  │ Complete          │  │
│ └──────┘ └──────┘ └──────┘ └──────┘  └──────────────────┘  │
│                                                              │
│ [All] [Urgent] [High] [Medium] [Low]   [🔍 Filter tasks]   │
│                                                              │
│ ┌──────────┐ ┌──────────┐ ┌────────┐ ┌────────┐            │
│ │ ● To Do  │ │ ● In Prog│ │ ●Review│ │ ● Done │            │
│ │ 2        │ │ 3        │ │ 1      │ │ 4      │            │
│ ├──────────┤ ├──────────┤ ├────────┤ ├────────┤            │
│ │ [Card]   │ │ [Card]   │ │ [Card] │ │ [Card] │            │
│ │ [Card]   │ │ [Card]   │ │        │ │ [Card] │            │
│ │          │ │ [Card]   │ │        │ │ [Card] │            │
│ │          │ │          │ │        │ │ [Card] │            │
│ └──────────┘ └──────────┘ └────────┘ └────────┘            │
└─────────────────────────────────────────────────────────────┘
```

### Stat Cards
- 4 cards in a row: each shows count + label + colored left border
- Colors: To Do = `border-l-zinc-400`, In Progress = `border-l-blue-500`, Review = `border-l-amber-500`, Done = `border-l-emerald-500`
- Completion bar: `h-2` with animated fill, percentage label

### Priority Filter Tabs
- Horizontal pill tabs: All, Urgent, High, Medium, Low
- Active tab: filled background, inactive: ghost
- Filters kanban columns to show only matching priority

### Overdue Card Styling
- Cards with `dueDate < now && status !== DONE` get: `ring-red-500/50` border + small "Overdue" badge

## Task Detail — Enhanced Layout

```
┌──────────────────────────────────────────────────────────────┐
│ ← Tasks > Task Title                                          │
│                                                                │
│ ⚠️ This task is 3 days overdue                                │
│                                                                │
│ ┌──────────────────────────────────────────────────────────┐  │
│ │ 📋 Design homepage wireframes              [Edit] [Delete]│  │
│ │    URGENT · In Progress · Website Redesign               │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ Status: [To Do] [In Progress] [Review] [Done]           │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                │
│ ┌──────────────────┐  ┌──────────────────────────┐           │
│ │ 📝 Description    │  │ 📊 Details                │           │
│ │                   │  │                          │           │
│ │ No description    │  │ Priority: Urgent         │           │
│ │ added             │  │ Project: Website Redesign│           │
│ │                   │  │ Due:     Mar 10, 2026    │           │
│ │                   │  │ Created: Mar 5, 2026     │           │
│ │                   │  │ Updated: Mar 8, 2026     │           │
│ └──────────────────┘  └──────────────────────────┘           │
│                                                                │
│ ┌──────────────────────────────────────────────────────────┐  │
│ │ 📂 Other tasks in Website Redesign (3)                   │  │
│ │                                                            │  │
│ │ ● To Do    Set up analytics tracking                       │  │
│ │ ● In Prog  Write homepage copy                             │  │
│ │ ● Done     Design logo variations                          │  │
│ └──────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

### Quick Status Changer
- Horizontal button row below header
- Each button = one status, current status is highlighted/filled
- Click calls `updateTaskStatus` directly — no dialog needed

### Overdue Warning Banner
- Yellow/amber banner with AlertIcon
- "This task is X days overdue" text
- Only shows if `dueDate < now && status !== DONE`

### Related Tasks Sidebar
- Card showing "Other tasks in [Project Name] (count)"
- Lists up to 5 sibling tasks with status dot + title
- Clickable — navigates to that task

---

# Acceptance Criteria

- [ ] Kanban cards link to `/tasks/[id]`
- [ ] Edit/delete hover buttons on kanban cards
- [ ] 4 stat cards show per-status counts
- [ ] Completion percentage bar renders correctly
- [ ] Priority filter tabs filter kanban cards
- [ ] Overdue tasks have red ring border
- [ ] Quick status changer updates task status
- [ ] Overdue warning banner shows on past-due tasks
- [ ] Related tasks sidebar shows sibling tasks
- [ ] TypeScript: zero errors
- [ ] Lint: zero errors
- [ ] Build: successful

---

# Definition of Done

- All acceptance criteria satisfied
- Lint passes
- Build passes
- Documentation updated

---

# Changelog Entry

```
## v0.18.0 — Task Module UI Overhaul

### Added
- Kanban cards link to /tasks/[id] detail page
- Edit/delete action buttons on kanban cards (hover reveal)
- Status stat cards with per-status counts
- Completion percentage bar
- Priority filter tabs (All, Urgent, High, Medium, Low)
- Overdue task highlighting (red ring on past-due cards)
- Quick status changer button row on task detail
- Overdue warning banner on task detail
- Related tasks sidebar showing sibling tasks in same project
- getTasksByProject server action
```
