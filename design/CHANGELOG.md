# Changelog

All notable changes to AI Agency OS design and documentation.

---

## [0.3.0] — 2026-07-13

### Tasks Feature

#### Added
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
- Search/filter on the kanban board

#### Changed
- Project model now has tasks relation
- Navigation "Tasks" item is now active (comingSoon removed)

---

## [0.2.0] — 2026-07-12

### Design QA Polish Pass

#### Fixed

- **Shared animation variants**: Created `pageContainerVariants` and `pageItemVariants` in `lib/animations.ts`, applied to Dashboard, Clients, Projects, and Tasks pages for consistent entrance animations
- **Tasks page max-width**: Changed from `max-w-[1600px]` to `max-w-[1400px]` to match all other pages
- **Sidebar hover state**: Added missing `group` class to enable hover effect on collapse button
- **Dashboard spacing**: Changed `space-y-8` to `space-y-6` for consistency with other pages
- **Cleaned unused imports**: Removed `ArrowDownRight`, `Button`, `Badge` from `dashboard/content.tsx`; `ArrowRight`, `Badge` from `clients/content.tsx`; `ArrowRight`, `Badge` from `projects/content.tsx`; `Badge` from `tasks/content.tsx`

#### Changed

- **Clients page**: Updated to use shared `pageContainerVariants` and `pageItemVariants` instead of custom `containerVariants` and `itemVariants`
- **Projects page**: Updated to use shared `pageContainerVariants` and `pageItemVariants`
- **Tasks page**: Updated to use shared `pageContainerVariants` and `pageItemVariants`
- **Dashboard page**: Updated to use shared `pageContainerVariants` and `pageItemVariants`

#### Verified

- `next build` completed successfully — all 9 pages static-generated, zero errors

---

## [0.1.0] — 2026-07-12

### Initial Design Documentation

#### Added

- `design/README.md` — Master documentation index
- `design/01_DESIGN_BIBLE.md` — Core design principles, visual identity, spacing, typography
- `design/02_COMPONENT_SYSTEM.md` — Every UI component with exact code examples
- `design/03_DEVELOPMENT_WORKFLOW.md` — Setup, build, file structure, conventions
- `design/04_PAGE_BLUEPRINTS.md` — Exact layout composition for each page
- `design/05_ANIMATIONS_AND_MOTION.md` — Spring configs, animation patterns, Framer Motion usage
- `design/06_QA_CHECKLIST.md` — Automated and manual QA checks for consistency

#### Changed

- Promoted `/design/` folder as the authoritative design reference (supersedes root `DESIGN_TOKENS.md`, `DESIGN_AUDIT.md`, and `/design-review/` folder)

---

## [0.0.1] — 2026-07-12

### Project Initialization

#### Added

- Next.js 16.2.6 project with React 19
- Tailwind CSS 4 with custom design tokens
- Framer Motion 12.42 for animations
- Lucide React 1.16 for icons
- Custom UI components: `premium-button`, `premium-badge`, `premium-input`, `premium-card`, `premium-modal`, `premium-table`
- App shell: sidebar, top navigation, content layout
- Dashboard with revenue chart, metrics, activity feed, AI insights
- Clients page with filterable table and side panel
- Projects page with status tabs, AI sort, and active project cards
- Tasks page with kanban board (4 columns, 14 tasks)
- Auth pages: login, register, forgot password
- Light/dark theme support
- Shared animation utilities in `lib/animations.ts`
- Shared utility functions in `lib/utils.ts`
- Dead code components (marked `components/premium-` prefix) for reference

#### Design Tokens

- Background: `0 0% 100%` (light) / `0 0% 9%` (dark)
- Foreground: `0 0% 9%` (light) / `0 0% 98%` (dark)
- Primary: `240 5.9% 10%` (light) / `0 0% 98%` (dark)
- Muted: `0 0% 96.1%` (light) / `0 0% 15.3%` (dark)
- Border: `0 0% 89.8%` (light) / `0 0% 17.2%` (dark)
- Accent: `0 0% 96.1%` (light) / `0 0% 14.9%` (dark)
- Border radius: 8px (default), 12px (cards), 6px (badges)
- Shadow: `0 1px 3px rgb(0 0 0 / 0.1)` (cards)
- Font family: Inter (system stack)
- Transition: `all 200ms cubic-bezier(0.4, 0, 0.2, 1)`

---

## Version History

| Version | Date | Description |
|---------|------|-------------|
| 0.3.0 | 2026-07-13 | Tasks feature — kanban board, CRUD, server actions |
| 0.2.0 | 2026-07-12 | Design QA polish pass — 7 inconsistencies fixed |
| 0.1.0 | 2026-07-12 | Initial design documentation (6 files) |
| 0.0.1 | 2026-07-12 | Project initialization |
