# Changelog

## v0.20.1 — Repo Cleanup

### Added
- Rate limiting to auth server actions (register, requestPasswordReset, resetPassword, resendVerificationEmail) — IP-based
- Rate limiting to dashboard server actions (getDashboardData) — user-based
- Rate limiting to prompt-templates server actions (all 10 functions) — user-based

### Fixed
- Removed `console.log` from `src/lib/email/client.ts`
- Set `metadataBase` in `src/app/layout.tsx` — eliminates build warning

## v0.20.0 — Client Detail UI

### Added
- Quick status changer on client detail page (Active / Inactive / Lead pills)
- Projects card showing client's projects with status badges and links
- Tasks summary card with aggregate counts by status
- `getClientWithRelations()` server action for fetching client with projects + tasks
- `updateClientStatus()` server action for lightweight status-only updates
- `client-project-list.tsx` — new component
- `client-task-summary.tsx` — new component

## v0.19.0 — Project Detail UI

### Added
- Project detail page now fetches and displays tasks linked to the project
- Task statistics card with per-status counts and completion percentage bar
- Project task list card showing first 10 tasks with status dots and priority badges
- Empty state for project task list when no tasks exist
- "View all X tasks" link when more than 10 tasks

### Changed
- `TaskStats` component now accepts pre-computed `{ counts, total }` in addition to raw tasks array
- Project detail page server-fetches tasks via `getTasksByProject()`
- Project form save now uses `handleEditSave` directly

## v0.18.0 — Task Module UI Overhaul

### Added
- Kanban cards now link to `/tasks/[id]` detail page
- Edit/delete action buttons on kanban cards (hover reveal)
- Status stat cards with per-status counts and colored left borders
- Completion percentage bar with animated fill
- Priority filter tabs (All, Urgent, High, Medium, Low)
- Overdue task highlighting (red ring border + "Overdue" badge on past-due cards)
- Quick status changer button row on task detail page
- Overdue warning banner on task detail ("This task is X days overdue")
- Related tasks sidebar showing sibling tasks in same project
- `getTasksByProject` server action for related tasks
- `task-utils.ts` — shared `isOverdue()`, `getDaysOverdue()`, status button styles

### Changed
- Task detail page: revised layout with better Details/Timeline cards
- Kanban board: stat cards + priority filter below header
- Kanban cards: edit/delete buttons appear on hover

## v0.17.0 — Email Delivery: Resend → Nodemailer (SMTP)

### Added
- Nodemailer SMTP transporter for email delivery (`src/lib/email/client.ts`)
- `validateLogin` server action — bcrypt password check without signIn crash
- `checkEmailStatus` server action — returns exists/verified status
- Resend verification email link in login warning alert
- Distinct login error messages: "No account found" / "Please verify email" / "Invalid password"
- Auth success screens redesigned: centered layout, icon, heading, description, full-width button
- Cursor pointer globally for buttons, links, and interactive elements
- Alert component: border, flex layout with icon spacing

### Changed
- Email delivery: Resend API → Nodemailer SMTP (Gmail/Outlook/etc.)
- Login flow: validates password via DB before creating session (avoids signIn 431 crash)
- JWT payload: removed `image` and `emailVerified` to keep cookie small
- Proxy email verification gate: `RESEND_API_KEY` → `SMTP_USER`

### Fixed
- Email verification enforcement: unverified users blocked from login
- Login shows correct error for each scenario (not found / unverified / wrong password)
- HTTP 431 error from oversized JWT cookie
- `signIn` crash with ClientFetchError on unverified emails
- Duplicate Cloudinary config in upload/sign route (now imports from shared module)

### Removed
- `resend` package (replaced by `nodemailer`)
- `motion-dom` unused dependency
- `@types/nodemailer` moved to devDependencies

---

## v0.16.0 — Prompt Templates UI Improvements + Export System

### Added
- Export dropdown on AI output panel (Copy, Save to KB, Download MD/HTML/PDF)
- Save AI output to Knowledge Base as article
- Download as Markdown file
- Download as styled HTML file
- Download as PDF via browser print dialog
- Markdown-to-HTML converter for exports
- Skeleton loading states on list and detail pages
- Color-coded category badges (7 colors: blue, emerald, purple, amber, rose, cyan, gray)
- Edit button on template detail page toolbar
- Pin/Duplicate/Edit/Delete toolbar on detail page
- "No executions yet" empty state on detail page
- Token count and model badges on execution history items
- Variable panel header with progress counter (2/4 filled)
- Toast notifications for all actions (create, delete, duplicate, update, copy, export)
- ConfirmDialog for delete confirmation (replaced custom modal)

### Changed
- Template cards: hover scale + shadow animation + purple glow
- Template cards: click name/icon to navigate to detail
- Execution history: hover effect + token/model badges
- Variable panel: card wrapper with border and header bar
- Category filter: color-coded badges instead of plain text

### Fixed
- React Strict Mode bug: removed `cancelled` flag from detail page useEffect that prevented data loading in dev mode
- Prisma client stale cache: regenerated and cleared .next cache

---

## v0.15.0 — Files + Cloudinary Storage

### Added
- Cloudinary integration for all file uploads (server-side, API secret never exposed to client)
- `/files` page with responsive grid (1-4 columns), search, and type filters (All / Images / Documents)
- `File` Prisma model with url, publicId, type, mimeType, size, folder, soft delete
- File upload zone with drag-and-drop, 200MB limit
- File cards with image previews, document icons, hover actions (open, delete)
- File preview slide-over with full-size image view and document download
- Type filter chips (All, Images, Documents) with counts
- Shared Cloudinary upload/delete utility (`src/lib/upload/cloudinary.ts`)
- KB attachments now upload to Cloudinary (replaced base64 storage)
- User avatars now upload to Cloudinary (replaced base64 storage)
- Old Cloudinary avatars auto-deleted on replacement
- Files navigation link with FolderOpenIcon and shortcut G F
- File preview modal split into focused sub-components (ImageViewer, PdfViewer, TextViewer, VideoViewer, AudioViewer)
- Inline file rename (pencil icon → input → confirm/cancel)
- File rename server action with validation
- Upload progress system with real-time XHR progress tracking, queue management, cancel, retry
- `/api/upload/sign` endpoint for Cloudinary signed upload params
- `registerUploadedFile` server action for client-side upload registration
- `generateCloudinaryPreviewUrl()` using SDK `cloudinary.url()` for access-controlled assets
- `generateCloudinaryDownloadUrl()` using SDK `cloudinary.url()` with `fl_attachment`
- Blob-based download via `triggerDownload()` for cross-origin Cloudinary URLs
- ImageViewer with zoom/pan/scroll/fit/mousewheel/pinch/drag
- PdfViewer with PDF.js canvas rendering, zoom controls, page navigation
- TextViewer with fetch→text display and JSON formatting
- UnsupportedPreview for ZIP/Office/etc file types
- ZIP MIME types: `application/x-zip-compressed`, `application/x-zip`, `multipart/x-zip`
- Dangerous extensions blocklist (87 entries) in `config/files.ts`
- `EXTENSION_MIME_MAP` for cross-validation
- `FileData` type now includes `previewUrl`, `downloadUrl`, `resourceType`, `format`

### Changed
- Knowledge Base attachment type now includes `publicId` for Cloudinary deletion
- Avatar upload no longer uses canvas resize — Cloudinary handles transformations
- File preview modal refactored from single 1450-line file to 12 focused modules
- File card now uses shared utilities from `file-preview-utils.ts` (eliminated duplication)
- Upload migrated from Server Action to direct Cloudinary browser upload for real progress
- `useUpload` hook returns `{ xhr, promise }` for cancel support
- `uploadToCloudinaryDirect()` uses XHR with `upload.onprogress`
- Removed `access_control` from all Cloudinary uploads (root cause of 401 errors)
- Preview URLs now use `generateCloudinaryPreviewUrl()` instead of raw `secure_url`
- Download uses blob-based `triggerDownload()` instead of `<a href download>`

### Removed
- `console.log` debug statements from production code (uploadFile, email client)
- Root-level debug scripts (`test-debug.mjs`, `test-cloudinary-audit.mjs`)
- Empty `scripts/` directory
- `getPreviewUrl()`, `getThumbnailUrl()`, `getOriginalUrl()`, `generateCloudinaryUrl()` from cloudinary-helpers.ts
- `access_control` from upload params (was causing 401 errors)

---

## v0.14.0 — Knowledge Base

### Added
- Knowledge Base page at `/knowledge-base` with responsive grid layout (1/2/3 columns)
- `KnowledgeBase` Prisma model with title, content (markdown), category, tags, attachments (JSON), isPinned, soft delete
- `ProjectKnowledgeBase` junction table for many-to-many project linking
- 9 server actions: getItems, getItem, createItem, updateItem, deleteItem, togglePin, getCategories, linkToProject, unlinkFromProject
- Zod validation schemas with category enum and attachment limits
- Category filter chips with color-coded categories: Brand Guidelines (blue), API Documentation (green), Style Guide (purple), Client Reference (amber), Process (rose), General (gray)
- Tag input with autocomplete, keyboard support, and duplicate prevention
- Image attachment upload with drag-and-drop, preview thumbnails, 5MB limit, max 10 images
- Slide-over panel for reading full articles with markdown rendering and image gallery
- Pin/unpin articles with dedicated pinned section
- Search across title, content, and tags (debounced 300ms)
- Empty state and no-results state with clear filters button
- Loading skeleton grid
- Knowledge Base navigation link with BookOpenIcon

### Changed
- Proxy updated to protect `/knowledge-base` route
- Navigation updated with Knowledge Base entry

### Security
- All actions rate-limited via withRateLimit wrapper
- Owner-only access via getAuthenticatedUserId

## v0.13.0 — Rate Limiting

### Added
- Database-backed rate limiting via `RateLimit` Prisma model with composite unique index `(key, windowStart)`
- Auth endpoint rate limits: login (5/15min/IP), register (3/1hr/IP), forgot-password (3/15min/IP), reset-password (5/15min/IP), verify-email-resend (3/15min/IP)
- Server action rate limits: create (30/min/user), update (60/min/user), delete (10/min/user)
- `checkRateLimit()` core function with atomic DB increments and expiry-based windows
- `withRateLimit()` wrapper for server actions — checks auth, applies limits, returns 429 on breach
- `getClientIp()` with X-Forwarded-For support for proxied deployments
- `cleanupExpiredRateLimits()` for automatic cleanup (every 5 minutes)
- Proxy-level rate limiting for all auth POST endpoints
- `RateLimit` table + Prisma migration `20260714101755_add_rate_limit`

### Changed
- All server actions (clients, projects, tasks, notes, user-profile) wrapped with `withRateLimit()`
- Auth actions (register, requestPasswordReset, resetPassword, verifyEmail, resendVerificationEmail) rate-limited via proxy

### Security
- Brute-force protection on login (5 attempts/15min)
- Registration abuse prevention (3 attempts/hour)
- Password reset abuse prevention (3 attempts/15min)
- Server action abuse prevention (30 creates, 60 updates, 10 deletes per minute)

## v0.12.0 — User Profile

### Added
- Settings page at `/settings` with three sections: Profile, Change Password, Danger Zone
- Profile form — edit name, email, avatar with change detection (dirty state)
- Avatar upload component with canvas-based resize to 256×256, 2MB limit, JPEG/PNG/WebP
- Password form — current password + new password + confirm, show/hide toggles, client-side validation
- Delete account form — password confirmation + ConfirmDialog, cascading soft-delete via `$transaction`
- `getUserProfile` server action returning profile data with serialized dates
- `updateUserProfile` server action — email change triggers re-verification
- `changePassword` server action — bcrypt verify + hash + update
- `deleteAccount` server action — bcrypt verify + cascade soft-delete (notes, tasks, projects, clients, user)
- `User.deletedAt` field + Prisma migration `20260714094824_add_user_deleted_at`
- Zod schemas: `updateProfileSchema`, `changePasswordSchema` (with refine), `deleteAccountSchema`

### Changed
- UserMenu now includes Settings link navigating to `/settings`
- `UserMenu` renders Settings icon in trigger and as first dropdown item

### Fixed
- Settings icon in UserMenu now links to a working page

## v0.11.0 — Notes Feature

### Added
- Note model with title, content (markdown), isPinned, template, soft delete, and project/user relations
- Note server actions: getNotes, getNote, createNote, updateNote, deleteNote, togglePin
- Note validation schemas with Zod — template field validated against known keys (blank, meeting, brainstorm, retrospective, research)
- Shared `NoteData` type exported from server actions for consistent client-side types
- Note list component with debounced search (300ms), template filter chips with `aria-pressed`, pinned section
- Note card component with template-colored left border, pin indicator, snippet preview, view/edit/delete actions
- Note form component with template selector, markdown preview/edit toggle, character count (X / 50,000)
- Quick note form for sidebar — project selector + title + template + markdown content
- Shared `MarkdownPreview` component using react-markdown + remark-gfm with full GFM support (tables, strikethrough, task lists)
- 5 note templates: Blank, Meeting Notes, Brainstorm, Retrospective, Research
- Template-based colored left borders: Meeting (blue), Ideas (amber), Retro (emerald), Research (violet), General (gray)
- "New Note" quick action in sidebar with distinct StickyNoteIcon + PlusIcon indicator
- Notes section integrated into Project Detail page
- Keyboard accessibility — Enter/Space on note title and snippet opens view dialog
- Optimistic pin toggle with rollback on failure + disabled during operation
- Prisma migration for Note model

### Changed
- Sidebar divided into labeled sections: Menu, Projects, Quick Actions
- Quick action buttons now have distinct icons: FolderPlusIcon, UserPlusIcon, ListChecksIcon, StickyNoteIcon
- `MarkdownPreview` extracted to shared component — eliminates 3x duplication across note-card, note-form, quick-note-form
- Server action error handling now logs actual error messages (matches clients/projects/tasks pattern)
- `getNotes` uses `Prisma.NoteWhereInput` instead of `Record<string, unknown>` for type-safe queries
- Date serialization — `NoteData` uses ISO strings, parsed on client via `new Date()`
- `getNote` return type annotated as `NoteActionResult<NoteData>` with serialized dates

### Fixed
- Date serialization type mismatch — server returns strings, types now match
- Template enum validation — Zod rejects invalid template values
- Keyboard accessibility on clickable note elements (title, snippet)
- Missing loading state on pin toggle — now disabled during operation
- Template filter chips missing `aria-pressed` for assistive technology
- Unused `markdownComponents` export removed

## v0.10.0 — Forgot Password + Email Verification

### Added
- Password reset flow: `/forgot-password` → email with token → `/reset-password`
- Email verification flow: register → email with token → `/verify-email` → verified
- `/verify-email/pending` page with resend verification + sign-out
- `PasswordResetToken` and `EmailVerificationToken` Prisma models with 1-hour expiry, single-use tokens
- Server actions: `requestPasswordReset`, `resetPassword`, `verifyEmail`, `resendVerificationEmail`
- Auth helpers: `generateToken`, `createPasswordResetToken`, `validatePasswordResetToken`, `createEmailVerificationToken`, `validateEmailVerificationToken`, token invalidation functions
- Resend email integration with dev console fallback (logs clickable link to server console)
- Email templates for password reset and email verification
- Proxy email verification guard — unverified users blocked from protected routes
- "Forgot password?" link on login page
- "Sign out" button on verify-email/pending page
- `emailVerified` in JWT/session callbacks (Edge-compatible, no DB query in proxy)
- `NEXT_PUBLIC_SITE_URL` env var for email links
- `RESEND_API_KEY` env var — verification guard activates only when configured
- `resend` npm dependency

### Changed
- `authorize` in `auth.config.ts` now returns `emailVerified` from DB user
- `register` action always sets `emailVerified: null` (no skip), sends verification email
- `register` action uses `prisma.user.create({ select: { id: true } })` — single query
- Proxy allows unverified logged-in users to access auth pages (sign out)
- Proxy passes email param to `/verify-email/pending` redirect URL
- `sendEmail` lazy-initializes Resend client — no crash when `RESEND_API_KEY` is missing

### Fixed
- Login loop for unverified users (stuck on `/verify-email/pending` with no way to sign out)
- `authorize` not returning `emailVerified` — JWT always had null regardless of DB state
- Resend constructor crashing at module load when API key is undefined

## v0.9.1 — Drag and Drop + Repo Cleanup

### Added
- @dnd-kit/core and @dnd-kit/sortable dependencies for drag-and-drop
- Drag-and-drop between kanban columns with optimistic updates
- DragOverlay with rotated card clone during drag
- Column drop highlight on hover
- Keyboard-accessible drag (Arrow keys, Enter/Space)
- Touch support via PointerSensor with distance activation constraint
- Toast notification on failed status update with revert
- `getProjectOptions()` server action for project dropdowns
- `getClientOptions()` server action for client dropdowns
- `"use server"` directive added to `lib/dashboard/actions.ts`
- ARIA landmarks on kanban board container
- Retroactive feature spec at `context/features/drag-and-drop/drag-and-drop.md`

### Changed
- KanbanColumn uses useDroppable and SortableContext
- KanbanCard uses useSortable with transform/transition
- KanbanBoard manages DndContext, sensors, and drag state
- Server action return types now use generics (`ClientActionResult<T>`, `ProjectActionResult<T>`, `TaskActionResult<T>`) — eliminates all `as never` casts
- `tasks-page.tsx` and `projects-page.tsx` now use server actions instead of direct Prisma queries
- Detail pages (`tasks/[taskId]`, `projects/[projectId]`, `clients/[clientId]`) now use server actions instead of direct Prisma queries
- Marketing layout uses `siteConfig.url` instead of hardcoded URL
- `siteConfig.url` reads from `NEXT_PUBLIC_SITE_URL` env variable with localhost fallback
- Status labels in `task-status-dot.tsx` and `kanban-column.tsx` now use `TASK_STATUS_CONFIG` as single source of truth

### Fixed
- Architecture: removed direct Prisma imports from 4 components (tasks-page, projects-page, tasks detail, projects detail)
- Type safety: replaced `data: unknown` in all server action return types with proper generic types
- URL inconsistency: marketing layout now uses `siteConfig.url` instead of hardcoded `https://aiagencyos.com`

## v0.9.0 — Landing Page

### Added
- Marketing route group at `(marketing)/` with dedicated layout
- Landing page with 12 sections: Hero, Logo Bar, Features, Bento Showcase, How It Works, Metrics, Testimonials, Pricing, FAQ, Final CTA, Footer
- Sticky navbar with scroll progress bar, active section indicator, and glassmorphism on scroll
- Mobile hamburger menu via Sheet with icon-labeled nav links
- CSS-only dashboard mockup in hero section (no images)
- Shared Accordion component using `@base-ui/react/accordion`
- Animated number counters in metrics section (count up on viewport enter)
- Framer Motion viewport animations on all sections (staggered entrance)
- Glassmorphism cards with `backdrop-blur-xl` and `border-white/20`
- Hover scale micro-interactions (`hover:scale-[1.02]`) on all cards and buttons
- SEO metadata with OpenGraph tags in marketing layout

### Changed
- Logo component accepts `href` prop (default `"/"`)
- Sidebar Logo now links to `/dashboard` instead of `/`
- Smooth scroll enabled via `scroll-behavior: smooth` in globals.css
- Accordion keyframe animations added to globals.css

### Removed
- Root `src/app/page.tsx` (replaced by `(marketing)/page.tsx`)

## v0.8.0 — UI Refinements

### Added
- Card component variant system (default, elevated, gradient, glass, bordered) with size="sm"
- Recent projects section in sidebar (dynamic from DB)
- Quick actions dropdown in sidebar header (New Project/Client/Task)

### Changed
- Sidebar uses glassmorphism: `bg-sidebar/80 backdrop-blur-xl border-r border-sidebar-border/50`
- Sidebar nav items have `hover:scale-[1.02]` micro-interaction
- Table rows have `hover:bg-muted/30` transition
- Content max-width increased to `max-w-[1400px]` / `2xl:max-w-[1600px]`
- Detail page cards (Client, Project, Task) use `size="sm"` for compact padding
- Form inputs auto-focus first field on open

### Removed
- `ui/badge.tsx` (unused component, zero imports)

## v0.6.0 — Projects

### Added
- Project model with status enum (ACTIVE, COMPLETED, ON_HOLD, CANCELLED)
- Projects relation on Client model
- Server actions: getProjects, getProject, createProject, updateProject, deleteProject
- Project list page at /projects with card-based layout (active cards + compact list rows)
- ProjectCard component with accent bar, client info, meta row
- ProjectRow component for non-active projects with status badge
- Project detail page at /projects/[projectId]
- Project form (create/edit) with Dialog
- Navigation entry for Projects (no longer comingSoon)
- Toast notifications for project actions

### Changed
- Client model now has projects relation
- Client and Project detail pages: grids now use `lg:grid-cols-4` for better large-screen layout
- Client detail metadata moved from standalone text into Activity card

### Fixed
- `?` fallback avatar replaced with FolderKanbanIcon in project detail and row components
- Client/status not persisting on create/edit due to controlled Select not populating FormData — added hidden inputs

## v0.5.0 - UI/UX Redesign

### Added
- Indigo brand color system (primary: #5046e5 light, #7c6cf0 dark)
- Semantic color tokens (success, warning, info) in globals.css
- Border opacity tiers (--border-strong, --border-default, --border-subtle)
- Entrance animations via Framer Motion (lib/animations.ts, providers/animations-provider.tsx)
- PageHeader component with title, description, and action slot
- Dashboard Revenue Hero Card with gradient, sparkline, and progress bar
- Dashboard AI Insights dark gradient panel with violet accents
- Auth split-panel layout with gradient brand panel, grid pattern, ambient glow, and stats
- TopNav sticky backdrop-blur header with breadcrumbs
- Sidebar section group labels ("Workspace", "Intelligence")
- Sidebar gradient logo with online indicator
- Login form: "Remember me" checkbox, "Forgot password" link, password visibility toggle
- Register form: confirm password field, password strength indicator, terms of service text
- Activity card color-coded icons by type

### Changed
- Badge success/warning variants now use semantic tokens (--success, --warning)
- Alert success/info/warning variants now use semantic tokens
- Button transition-all changed to transition-colors for performance
- Dialog overlay reduced to bg-black/60 with backdrop-blur-sm
- Sheet overlay standardized with Dialog (bg-black/60, backdrop-blur-sm)
- Dialog radius changed to rounded-xl
- TableHead font weight reduced from font-semibold to font-medium
- EmptyState padding made responsive (p-6 md:p-12)
- StatCard values use font-mono, trends use semantic colors
- FormField spacing reduced to space-y-1.5
- PageContainer max-width increased to max-w-[1400px]
- SectionHeader renamed to PageHeader for page titles
- DashboardHero is now a gradient revenue card (no props)
- QuickActions only shows active actions (removed disabled buttons)
- User menu dropdown width fixed (removed Radix CSS variable reference)

### Fixed
- UserMenu Radix CSS variable reference removed (--radix-dropdown-menu-trigger-width)
- TopNav disabled "New" button removed
- ClientDetail double error reporting removed (Alert + toast → toast only)
- ClientDetail title font changed from font-bold to font-semibold tracking-tight

---

## v0.4.0 - Design System Reconciliation

### Added
- Badge component with 7 theme-safe variants (default, primary, secondary, success, destructive, warning, outline)
- Textarea component matching Input styling conventions
- Select compound component using @base-ui/react/select (Select, SelectTrigger, SelectValue, SelectContent, SelectItem)
- Dialog compound component using @base-ui/react/dialog with focus trap, Escape, backdrop (Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter)
- Table compound component (Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption)
- Alert shared component with 4 variants (error, success, info, warning)
- FormField shared component (FormField, FormFieldLabel, FormFieldError)
- EmptyState shared component with icon, title, description, action
- ConfirmDialog moved from clients/ to shared/ for cross-feature reuse
- Toast notifications on client create, edit, and delete actions
- Client names in list table are now clickable links to detail page

### Changed
- Design docs (01_DESIGN_BIBLE.md, 02_COMPONENT_SYSTEM.md, 07_UI_INVENTORY.md) updated to match actual @base-ui/react conventions (rounded-lg, h-8, ring-1 ring-foreground/10)
- status-badge.tsx migrated to use Badge component
- confirm-dialog.tsx migrated to use Dialog compound component
- client-list.tsx migrated to use Table, EmptyState components
- client-form.tsx migrated to use Textarea, Select, FormField, Alert components
- client-detail.tsx migrated to use Alert, Dialog modals for Add/Edit (replacing inline content replacement), ConfirmDialog for Delete
- login-form.tsx migrated to use FormField, Alert components
- register-form.tsx migrated to use FormField, Alert components
- Add Client and Edit Client now open as Dialog modals instead of replacing page content
- Delete button shows loading state via disabled + text swap instead of full-screen overlay
- Removed unused exports: DialogTrigger, DialogClose, SelectItemText, SelectItemIndicator, TableFooter
- Replaced inline error divs with shared Alert component in login page and clients-page
- Replaced local Client type in client-list.tsx with ClientData from validations

### Fixed
- Select component runtime error (SelectPositionerContext missing) — SelectContent now internally wraps Portal > Positioner > Popup
- Dialog component runtime error (DialogPortalContext missing) — DialogContent now internally wraps Portal > Backdrop > Popup
- QuickActions Button nativeButton warning — conditional nativeButton based on render prop

## v0.3.0 - Clients

### Added
- Prisma schema: ClientStatus enum, Client model with soft delete
- Server actions: getClients, getClient, createClient, updateClient, deleteClient
- Client list page at /clients with search, status filter, empty state
- Client detail page at /clients/[clientId] with profile, edit, delete
- Client form component supporting create and edit modes
- Status badge component with color-coded variants
- Confirm dialog component with keyboard dismissal and ARIA attributes
- Sidebar navigation "Clients" link with active state for nested routes
- Dashboard quick action "New Client" linked to /clients

### Changed
- Consolidated ClientData type into lib/validations/client.ts

## v0.2.0 - Authentication

### Added
- Auth.js v5 with GitHub OAuth and Credentials providers
- Prisma schema (User, Account, Session, VerificationToken)
- Login page with GitHub button and email/password form
- Register page with name/email/password form
- Route protection via proxy.ts
- SessionProvider integration
- UserMenu connected to real session data
- Zod validation schemas for auth forms
- Server actions for authenticate, register, signIn, signOut

### Changed
- UserMenu now uses useSession() instead of hardcoded data
- Root layout wrapped with AuthProvider

## v0.1.0 - Foundation

### Added
- Next.js 16 + TypeScript foundation
- shadcn/ui design system
- Dashboard shell
- Theme support
- Shared component library
- AI development workflow
- Architecture documentation
- Project standards
- Cleanup workflow

