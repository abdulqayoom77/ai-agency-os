# Feature Specification

Version: v0.15.1
Status: Draft

---

# Files UI Improvements

---

# Objective

Improve the Files page UX by fixing the PDF preview scrollbar issue, making the preview drawer fully responsive, adding granular file type filters, and giving each file type a distinct visual card treatment.

Current problems:
1. PDF preview has a horizontal scrollbar and content overflow
2. Preview drawer is not responsive on mobile (too wide, padding too large)
3. Only 3 filter options (All, Images, Documents) — no way to filter by PDF, Video, Audio, etc.
4. All non-image file cards look identical (grey background + generic icon)

---

# User Story

As an agency user, I want to preview files without visual bugs, filter my files by specific type, and quickly identify file types by their card appearance, so that I can manage my files efficiently.

---

# Business Value

- Professional file management experience (no scrollbar bugs)
- Faster file discovery with granular filters
- Better visual hierarchy reduces cognitive load
- Consistent with design system (responsive, dark mode, accessibility)

---

# Functional Requirements

- FR1: Fix PDF preview — no horizontal scrollbar, content fills available space
- FR2: Preview drawer responsive — full-width on mobile, max-w-2xl on desktop
- FR3: Expand file type filters from 3 → 7: All, Images, PDFs, Documents, Videos, Audio, Other
- FR4: Auto-hide filter chips with zero count (no empty categories shown)
- FR5: Distinct card background color per file type (image, pdf, video, audio, document, archive, text, other)
- FR6: Colored 3px left border on each card matching its type
- FR7: Type-specific icon color per file category
- FR8: Type badge on each non-image card (PDF, VIDEO, DOC, ZIP, TXT, etc.)

---

# Non-Functional Requirements

Performance: No additional API calls — all filtering client-side from existing file list
Security: No changes
Accessibility: Filter chips keyboard-navigable, card preview button has aria-label
Responsiveness: Preview drawer full-width on mobile, cards 1-2-3-4 column grid
Scalability: No changes

---

# Technical Requirements

Database: No changes
Server Actions: No changes — `getFiles(search, type)` already supports type filter, but type is limited to "image" | "document". Need to expand to support more categories OR do client-side filtering.
Validation: No changes
Authorization: No changes
Routing: No changes
State Management: Expand `FilterType` union type in page component
External Services: No changes

---

# UI Requirements

Pages:
- `/files` — Updated filter chips, updated card grid

Components:
- `FileCard` — Redesign with type-specific styling (background, icon color, badge, left border)
- `FilePreview` — Fix scrollbar, make responsive
- `FileTypeFilter` — Expand to 7 categories with auto-hide

Responsive behavior:
- Preview drawer: `max-w-full sm:max-w-2xl` (full-width mobile, 672px desktop)
- Header padding: `px-4 py-3 sm:px-6 sm:py-4`
- Filter chips: horizontal scroll on mobile if needed (`overflow-x-auto`)
- Cards: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`

---

# Database Changes

None

---

# API / Server Actions

No changes needed. Current `getFiles(search, type)` supports "image" | "document".

Option A (server-side): Expand type enum to include "pdf", "video", "audio", "archive", "text", "other"
Option B (client-side): Fetch all files, filter client-side by `file.mimeType` category

**Recommendation**: Option B (client-side) — no schema changes, no migration, instant filter switching. The file list is already fetched entirely into state.

---

# Validation

No changes

---

# Authorization

No changes

---

# Acceptance Criteria

- [ ] PDF preview has no horizontal scrollbar
- [ ] Preview drawer is full-width on mobile (375px)
- [ ] Preview drawer is max-w-2xl on desktop (1024px+)
- [ ] Filter chips show: All, Images, PDFs, Documents, Videos, Audio, Other
- [ ] Filter chips with zero count are hidden
- [ ] Each file type card has distinct background color
- [ ] Each file type card has colored left border (3px)
- [ ] Each file type card has type-specific icon color
- [ ] Each non-image card has a type badge (PDF, VIDEO, DOC, etc.)
- [ ] Dark mode works for all new colors
- [ ] Build passes
- [ ] Lint passes (0 errors)

---

# Risks

- Client-side filtering may show all files initially (no pagination). Acceptable for now — file count is expected to be moderate.
- Colored card backgrounds need to pass WCAG AA contrast for the text on top.

---

# Future Enhancements

- Server-side pagination for large file lists
- Drag-and-drop to organize files into folders
- File sharing between users
- Batch delete

---

# Definition of Done

- All acceptance criteria satisfied
- TypeScript has zero errors
- Lint passes
- Build passes
- QA checklist passes (responsive, dark mode, accessibility)
- Documentation updated (CHANGELOG)
