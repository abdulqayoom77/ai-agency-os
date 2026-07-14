# Feature Specification

Version: 1.0
Status: Complete

---

# Drag and Drop — Kanban Board

---

# Objective

Tasks already had a kanban board with 4 columns, but status changes required clicking into a modal. Users need to drag tasks between columns to change status — a core kanban interaction pattern that makes workflow visualization actionable.

---

# User Story

As a user,

I want to drag tasks between kanban columns,

So that I can quickly update task status without opening modals or navigating away from the board.

---

# Business Value

- Completes the kanban UX — board is now interactive, not just visual
- Reduces friction for status changes (drag vs. click + modal + select + save)
- Leverages existing `updateTaskStatus` server action — no new backend work
- @dnd-kit provides accessibility (keyboard, screen reader) out of the box

---

# Functional Requirements

- Drag task cards between kanban columns (TODO → IN_PROGRESS → REVIEW → DONE)
- Visual feedback during drag: card opacity change, column drop highlight
- Drag overlay: rotated card clone follows cursor
- Optimistic UI: card moves instantly, reverts on server failure
- Toast notification on failure with error description
- Keyboard accessible: Arrow keys to reorder, Enter/Space to grab/drop
- Touch support for mobile devices

---

# Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Performance | No layout shifts during drag; GPU-only transforms |
| Security | Server-side ownership check on `updateTaskStatus` |
| Accessibility | Keyboard navigation via @dnd-kit KeyboardSensor |
| Responsiveness | Works on touch devices (PointerSensor) |

---

# Technical Requirements

## Database
No changes — reuses existing `Task.status` field and `updateTaskStatus` server action.

## Dependencies
- `@dnd-kit/core` v6.3.1 — DndContext, DragOverlay, useDroppable, sensors
- `@dnd-kit/sortable` v10.0.0 — SortableContext, useSortable, verticalListSortingStrategy

## Components Modified
- `components/tasks/kanban-board.tsx` — DndContext wrapper, sensors, drag handlers, optimistic updates
- `components/tasks/kanban-card.tsx` — useSortable hook, drag state styling, KanbanCardOverlay export
- `components/tasks/kanban-column.tsx` — useDroppable hook, SortableContext, isOver prop for drop highlight

## Server Actions Reused
- `updateTaskStatus(id, status)` — existing action in `lib/tasks/actions.ts`

---

# Acceptance Criteria

- [x] Task cards are draggable between columns
- [x] Dragged card shows opacity reduction at source
- [x] Drag overlay (rotated clone) follows cursor
- [x] Target column highlights on hover
- [x] Card status updates optimistically on drop
- [x] Server action fires on drop; reverts UI on failure
- [x] Toast error notification on server failure
- [x] Keyboard: Tab to card, Enter/Space to grab, Arrow keys to move, Enter/Space to drop
- [x] Works on touch devices
- [x] No layout shifts during drag

---

# Risks

- @dnd-kit v10 may have API differences from v6 documentation — checked, compatible
- Optimistic updates could desync if server fails repeatedly — mitigated by revert + toast

---

# Definition of Done

- All acceptance criteria satisfied
- Lint passes
- Build passes
- No layout shifts (GPU-only transforms)

---

# Changelog Entry

```
## v0.9.1 — Drag and Drop + Repo Cleanup

### Added
- @dnd-kit/core and @dnd-kit/sortable dependencies
- Drag-and-drop between kanban columns with optimistic updates
- DragOverlay with rotated card clone during drag
- Column drop highlight on hover
- Keyboard-accessible drag (Arrow keys, Enter/Space)
- Touch support via PointerSensor with distance activation constraint
- Toast notification on failed status update with revert

### Changed
- KanbanColumn uses useDroppable and SortableContext
- KanbanCard uses useSortable with transform/transition
- KanbanBoard manages DndContext, sensors, and drag state
- Server action return types now use generics (eliminates `as never` casts)
- Components no longer import Prisma directly (use server actions)
- Status labels use TASK_STATUS_CONFIG as single source of truth
```
