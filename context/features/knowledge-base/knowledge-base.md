# Feature Specification

Version: 1.0
Status: Draft

---

# Knowledge Base

---

# Objective

Users currently have no way to store and organize reusable reference materials across projects. Notes are per-project, but agencies need a central repository for brand guidelines, style guides, API documentation, client-specific references, and other materials that apply across multiple projects.

This feature adds a `/knowledge-base` page where users can create, organize, and search reference articles with categories and tags.

---

# User Story

As an agency owner

I want a central knowledge base to store reusable reference materials

So that I can quickly access brand guidelines, style guides, and client references across all my projects

---

# Business Value

- Eliminates duplicate reference materials across projects
- Provides single source of truth for brand/style guidelines
- Reduces onboarding time for new team members (future: team management)
- Foundation for AI features — knowledge base can feed AI context (Phase 4)
- Improves project kickoff speed — reference existing materials instead of recreating

---

# Functional Requirements

- CRUD operations for knowledge base articles
- Categories for organizing articles (e.g., "Brand Guidelines", "API Docs", "Style Guide", "Client Reference", "General")
- Tagging system for flexible cross-category filtering
- Full-text search across title, content, and tags
- Markdown content with preview
- Image attachments (upload to base64 data URL, max 5MB per image, max 10 images per article)
- Pin articles for quick access
- Soft delete with recovery
- Link articles to projects (optional, many-to-many)

---

# Non-Functional Requirements

Performance

- Search debounced at 300ms
- Pagination for large knowledge bases (50 items per page)
- Indexed queries on category, tags, and user

Security

- Only the user can access their own knowledge base
- All server actions rate-limited (existing withRateLimit wrapper)

Accessibility

- WCAG AA contrast on all surfaces
- Keyboard navigable — Enter/Space to open articles
- Focus management on create/edit

Responsiveness

- Desktop: grid layout (2-3 columns)
- Mobile: single column stack

---

# Technical Requirements

Database

- New `KnowledgeBase` model: id, title, content (markdown), category, tags (string array), attachments (JSON — array of {url, name, size}), isPinned, userId, deletedAt, createdAt, updatedAt
- New `ProjectKnowledgeBase` junction table for many-to-many project links
- Indexes on userId, category, isPinned, createdAt

Server Actions

- `getKnowledgeBaseItems(search?, category?, tag?)` — list with filters
- `getKnowledgeBaseItem(id)` — single article
- `createKnowledgeBaseItem(input)` — create article
- `updateKnowledgeBaseItem(id, input)` — update article
- `deleteKnowledgeBaseItem(id)` — soft delete
- `toggleKnowledgeBasePin(id)` — pin/unpin
- `getKnowledgeBaseCategories()` — list distinct categories for user
- `linkToProject(knowledgeBaseId, projectId)` — link article to project
- `unlinkFromProject(knowledgeBaseId, projectId)` — remove link

Validation

- `createKnowledgeBaseSchema`: title (min 1, max 200), content (optional, max 100,000), category (one of known categories), tags (array of strings, max 20 tags, each max 50 chars)
- `updateKnowledgeBaseSchema`: partial of create schema

Authorization

- All actions require authenticated session via `getAuthenticatedUserId`
- User can only access their own articles

Routing

- `/knowledge-base` — main page with list/grid view
- No detail pages — articles open in slide-over panel (like Notes)

State Management

- Server actions with `useActionState` for forms
- Optimistic pin toggle (existing pattern from Notes)

External Services

- None

---

# UI Requirements

Pages

- `/knowledge-base` — main page with:
  - Header: title + "New Article" button
  - Search bar with debounced input
  - Category filter chips (scrollable horizontal)
  - Tag filter (multi-select dropdown)
  - Article grid (responsive: 1/2/3 columns)
  - Pinned section at top (if any pinned)

Components

- `KnowledgeBaseCard` — article card with category colored left border, title, snippet preview, tags, attachment count badge, pin indicator, edit/delete actions
- `KnowledgeBaseForm` — create/edit form with title, category selector, tag input, markdown content editor, image attachment upload, preview toggle
- `KnowledgeBaseSlideOver` — slide-over panel for viewing/reading full article with markdown rendering and image gallery
- `CategoryFilter` — horizontal scrollable chip list for category filtering
- `TagInput` — multi-tag input with autocomplete from existing tags
- `ProjectLinker` — dropdown to link/unlink articles to projects
- `AttachmentUpload` — drag-and-drop or click-to-upload image zone, preview thumbnails, remove button (max 10 images, 5MB each)

Dialogs

- ConfirmDialog for delete (existing shared component)

Empty States

- "No articles yet" with illustration + "Create your first article" CTA
- "No results found" for search/filter with clear filters button

Loading States

- Skeleton grid on initial load
- Button loading states on form submit

Error States

- Inline validation errors on form fields
- Toast on server action failure

Toasts

- "Article created" on success
- "Article updated" on success
- "Article deleted" on success
- "Article pinned/unpinned" on toggle

Responsive behavior

- Desktop: 3-column grid
- Tablet: 2-column grid
- Mobile: single column stack, slide-over becomes full-screen

---

# Database Changes

New Tables

- `KnowledgeBase` — id, title, content (@db.Text), category, tags (String[]), attachments (Json?), isPinned, userId, deletedAt, createdAt, updatedAt
- `ProjectKnowledgeBase` — id, knowledgeBaseId, projectId, createdAt (junction table)

Modified Tables

- None

Indexes

- `KnowledgeBase`: @@index([userId]), @@index([category]), @@index([isPinned]), @@index([createdAt])
- `ProjectKnowledgeBase`: @@unique([knowledgeBaseId, projectId]), @@index([projectId])

Relationships

- KnowledgeBase → User (many-to-one)
- KnowledgeBase → ProjectKnowledgeBase → Project (many-to-many via junction)

Migrations Required? — Yes

---

# API / Server Actions

getKnowledgeBaseItems(search?, category?, tag?)

- Fetches articles for current user with optional filters
- Returns: KnowledgeBaseData[] with serialized dates

getKnowledgeBaseItem(id)

- Fetches single article
- Returns: KnowledgeBaseData with linked project IDs

createKnowledgeBaseItem(input)

- Validates input, creates article
- Returns: { id }

updateKnowledgeBaseItem(id, input)

- Validates input, updates article
- Returns: { id }

deleteKnowledgeBaseItem(id)

- Soft deletes article (sets deletedAt)
- Returns: { id }

toggleKnowledgeBasePin(id)

- Toggles isPinned field
- Returns: { id, isPinned }

getKnowledgeBaseCategories()

- Returns distinct categories for current user
- Returns: string[]

linkToProject(knowledgeBaseId, projectId)

- Creates junction table entry
- Returns: { id }

unlinkFromProject(knowledgeBaseId, projectId)

- Removes junction table entry
- Returns: { id }

---

# Validation

Zod Schemas

- createKnowledgeBaseSchema: { title: string min 1 max 200, content?: string max 100000, category: string (one of known categories), tags?: string[] max 20 items each max 50 chars, attachments?: array of {url: string, name: string, size: number} max 10 items }
- updateKnowledgeBaseSchema: partial of create schema

Validation Rules

- Title required, 1-200 characters
- Content optional, max 100,000 characters (markdown)
- Category must be one of: "Brand Guidelines", "API Documentation", "Style Guide", "Client Reference", "Process", "General"
- Tags: array of strings, max 20 tags, each max 50 characters
- No duplicate tags (case-insensitive)
- Attachments: max 10 images, each url max 1000000 chars (base64), name max 100 chars, size max 5MB (5242880 bytes)

---

# Authorization

Who can:

Create — Authenticated user (own knowledge base)

Read — Owner only

Update — Owner only

Delete — Owner only (soft delete)

---

# Knowledge Base Categories

Predefined categories (stored as string, not enum, for flexibility):

| Category | Color | Description |
|---|---|---|
| Brand Guidelines | Blue | Logos, colors, typography, voice |
| API Documentation | Green | Endpoints, schemas, examples |
| Style Guide | Purple | Coding standards, design patterns |
| Client Reference | Amber | Client-specific materials |
| Process | Rose | Workflows, SOPs, checklists |
| General | Gray | Everything else |

---

# Testing Plan

Manual

- Create article with title, category, tags, content → verify appears in grid
- Search by title → verify filtered results
- Filter by category → verify only matching articles shown
- Filter by tag → verify only matching articles shown
- Pin article → verify appears in pinned section
- Edit article → verify changes persist
- Delete article → verify removed from grid
- Link article to project → verify appears in project detail
- Responsive: verify 1/2/3 column layouts

Vitest

- Schema validation tests for createKnowledgeBaseSchema, updateKnowledgeBaseSchema
- Server action tests: CRUD, search, filter, pin toggle, project linking

Playwright

- Full flow: login → knowledge base → create → search → filter → edit → delete
- Project linking: create article → link to project → verify in project detail

---

# Acceptance Criteria

- [ ] `/knowledge-base` page renders with article grid
- [ ] User can create article with title, category, tags, and markdown content
- [ ] User can edit existing articles
- [ ] User can delete articles (soft delete)
- [ ] Search works across title, content, and tags
- [ ] Category filter chips work correctly
- [ ] Tag filter works correctly
- [ ] Pin/unpin articles works
- [ ] Pinned articles appear in dedicated section
- [ ] Articles can be linked to projects
- [ ] Linked articles appear in project detail page
- [ ] Empty state shows when no articles exist
- [ ] No results state shows when search/filter yields nothing
- [ ] Responsive on mobile (375px), tablet, and desktop (2560px)
- [ ] TypeScript zero errors, lint passes, build passes

---

# Risks

- Large markdown content may impact render performance — mitigated by lazy loading slide-over
- Tag input may accumulate unused tags — acceptable for v1, cleanup in future
- Many-to-many project linking adds complexity — justified by cross-project reference use case

---

# Future Enhancements

- AI-powered article suggestions based on project context
- Article versioning (track changes over time)
- Collaborative editing (team management)
- Import/export knowledge base
- Article templates for common patterns
- Migrate attachments to S3/cloud storage (replace base64)
- Full-text search with ranking (Phase 4 AI integration)

---

# Definition of Done

- Requirements complete
- UI reviewed
- Validation implemented
- Authorization verified
- Tests passing
- Documentation updated
- Ready for production
