# 07 — UI Inventory

Complete inventory of every reusable UI element in AI Agency OS. Organized by category.

**Legend:**
- Status: **Complete** = implemented in prototype | **Planned** = designed but not built
- Reuse Priority: **Critical** = used on every page | **High** = used on most pages | **Medium** = used on some pages | **Low** = niche usage

---

## Layout

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `AppLayout` | `components/layout/app-layout.tsx` | App shell: sidebar + top-nav + content area | All dashboard pages | Critical | Complete |
| `Sidebar` | `components/layout/sidebar.tsx` | Collapsible navigation sidebar | AppLayout | Critical | Complete |
| `TopNav` | `components/layout/top-nav.tsx` | Breadcrumb, search, global actions | AppLayout | Critical | Complete |
| `PremiumLayout` | `components/premium-layout.tsx` | Alternative layout shell (dead code) | Not used | Low | Complete (deprecated) |

---

## Navigation

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Sidebar nav groups | `sidebar.tsx` | Grouped nav items with section labels | Sidebar | Critical | Complete |
| Sidebar active indicator | `sidebar.tsx` | `layoutId` animated pill on active nav item | Sidebar | Critical | Complete |
| Sidebar collapse toggle | `sidebar.tsx` | ChevronLeft icon, visible on hover | Sidebar | High | Complete |
| Breadcrumb | `top-nav.tsx` | `Workspace / {Page Name}` text pattern | TopNav | Critical | Complete |
| TopNav page name map | `top-nav.tsx` | Route-to-name mapping dictionary | TopNav | High | Complete |
| Notification badge | `sidebar.tsx` | Count badge on Notifications nav item | Sidebar | Medium | Complete |

---

## Forms

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Modal form pattern | `premium-modal.tsx` + content files | Create/edit forms inside modals | Clients, Projects, Tasks | High | Complete |
| Auth form pattern | `app/auth/*/page.tsx` | Full-page auth forms | Login, Register, Forgot Password | Medium | Complete |
| Form field pattern | Inline | `label + Input` with `space-y-1.5` spacing | All forms | High | Complete |
| Password strength indicator | `register/page.tsx` | 3-segment bar + text label | Register | Low | Complete |
| Checkbox pattern | Auth pages | `h-4 w-4 rounded border-border` | Login (remember me), Register (terms) | Medium | Complete |

---

## Buttons

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `Button` (premium) | `components/ui/premium-button.tsx` | Primary interactive element | Everywhere | Critical | Complete |
| `Button` (base-ui) | `components/ui/button.tsx` | Alternative button (base-ui primitive) | Not actively used | Low | Complete (unused) |
| Button: `default` | premium-button | Primary CTA — `bg-primary` | Page headers, modal footers | Critical | Complete |
| Button: `secondary` | premium-button | Secondary action — `bg-secondary` | — | Medium | Complete |
| Button: `outline` | premium-button | Tertiary action — border + bg | AI Sort, Cancel buttons | High | Complete |
| Button: `ghost` | premium-button | Toolbar action — transparent | — | Medium | Complete |
| Button: `destructive` | premium-button | Delete/remove — `bg-destructive` | — | Medium | Complete |
| Button: `link` | premium-button | Inline text action — underline | — | Low | Complete |
| Button size: `default` | premium-button | `h-10` standard | Form submissions | High | Complete |
| Button size: `sm` | premium-button | `h-8` compact | Page header CTAs (with `h-9` override) | Critical | Complete |
| Button size: `lg` | premium-button | `h-12` large | Hero CTAs | Low | Complete |
| Button size: `icon` | premium-button | `h-10 w-10` icon-only | — | Medium | Complete |
| Button size: `icon-sm` | premium-button | `h-8 w-8` small icon | — | Medium | Complete |
| Auth submit button | Auth pages | Full-width primary button with arrow | Login, Register, Forgot Password | Medium | Complete |
| Inline text link | Auth pages | `text-primary font-medium hover:text-primary/80` | "Get started", "Sign in", "Forgot password?" | Medium | Complete |

---

## Inputs

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `Input` | `components/ui/premium-input.tsx` | Text input with error support | All forms, search filters | Critical | Complete |
| Input: default | premium-input | `h-10 border border-border bg-input` | Modal forms | High | Complete |
| Input: filter | premium-input | `h-9 bg-muted/50 border-0 pl-9` | Page search/filter | High | Complete |
| Input: auth | Auth pages | `py-2.5 bg-muted/50 border rounded-xl pl-10` | Login, Register, Forgot Password | Medium | Complete |
| Input: error state | premium-input | `border-destructive focus-visible:ring-destructive` | Form validation | High | Complete |
| Input: disabled state | premium-input | `disabled:cursor-not-allowed disabled:opacity-50` | Loading states | Medium | Complete |
| Password input | Auth pages | Lock icon + eye/eyeoff toggle | Login, Register | Medium | Complete |
| Date input | Modal forms | `<Input type="date">` | Create Project, Create Task | Low | Complete |
| Email input | Modal forms + auth | `<Input type="email">` with Mail icon | Add Client, auth pages | Medium | Complete |
| Textarea | — | Multi-line text input | **Not implemented** | High | Planned |

---

## Cards

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `Card` | `components/ui/premium-card.tsx` | Base card container | Everywhere | Critical | Complete |
| `CardHeader` | premium-card | Title area (`p-6 pb-4`) | — | Medium | Complete |
| `CardContent` | premium-card | Body content (`p-6 pt-0`) | Everywhere | Critical | Complete |
| `CardFooter` | premium-card | Action area | — | Low | Complete |
| `CardTitle` | premium-card | Heading text | — | Low | Complete |
| `CardDescription` | premium-card | Subtext | — | Low | Complete |
| Card: standard | Inline pattern | `border-0 bg-card shadow-sm` | Dashboard, lists | Critical | Complete |
| Card: interactive | Inline pattern | Standard + `hover:shadow-md cursor-pointer` | Metric cards, project cards | High | Complete |
| Card: hero | Inline pattern | `bg-gradient-to-br ... shadow-2xl shadow-primary/25` | Revenue card | Low | Complete |
| Card: AI panel | Inline pattern | `bg-gradient-to-br from-[#141416] to-[#1a1a1e]` | AI Insights | Low | Complete |
| Card: table wrapper | Inline pattern | `border-0 bg-card shadow-sm overflow-hidden` | Client table | High | Complete |
| `PremiumCard` | `components/premium-card.tsx` | Alternative card (dead code) | Not used | Low | Complete (deprecated) |

---

## Tables

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `Table` | `components/ui/premium-table.tsx` | Table container with overflow scroll | Clients | High | Complete |
| `TableHeader` | premium-table | Header row — `bg-muted border-b` | Clients | High | Complete |
| `TableBody` | premium-table | Body container | Clients | High | Complete |
| `TableRow` | premium-table | Row — `hover:bg-muted/50 duration-100` | Clients | High | Complete |
| `TableHead` | premium-table | Header cell — `h-12 px-4 py-3 font-semibold` | Clients | High | Complete |
| `TableCell` | premium-table | Data cell — `px-4 py-3` | Clients | High | Complete |
| `TableFooter` | premium-table | Footer row | Not used | Low | Complete |
| `PremiumTable` | `components/ui/premium-table.tsx` | Same as Table (premium-* naming) | Clients | High | Complete |

---

## Drawers

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Client Side Panel | `clients/content.tsx` | Right-side detail panel (`w-[400px]`) | Clients page | Medium | Complete |
| Drawer (generic) | — | Reusable drawer component | **Not implemented** | High | Planned |

---

## Modals

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `Modal` | `components/ui/premium-modal.tsx` | State provider (context) | Clients, Projects, Tasks | Critical | Complete |
| `ModalTrigger` | premium-modal | Opens modal (supports `asChild`) | Clients, Projects, Tasks | Critical | Complete |
| `ModalContent` | premium-modal | Overlay + animated panel | Clients, Projects, Tasks | Critical | Complete |
| `ModalHeader` | premium-modal | Title bar with border | Clients, Projects, Tasks | Critical | Complete |
| `ModalTitle` | premium-modal | Heading text | Clients, Projects, Tasks | Critical | Complete |
| `ModalClose` | premium-modal | Close button (supports `asChild`) | Clients, Projects, Tasks | Critical | Complete |
| `ModalBody` | premium-modal | Form content area | Clients, Projects, Tasks | Critical | Complete |
| `ModalFooter` | premium-modal | Action buttons area | Clients, Projects, Tasks | Critical | Complete |
| `useModal` | premium-modal | Hook for modal context | — | Medium | Complete |
| Add Client modal | `clients/content.tsx` | Create new client form | Clients | Medium | Complete |
| New Project modal | `projects/content.tsx` | Create new project form | Projects | Medium | Complete |
| New Task modal | `tasks/content.tsx` | Create new task form | Tasks | Medium | Complete |

---

## Dialogs

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Confirmation dialog | — | Destructive action confirmation | **Not implemented** | High | Planned |
| Alert dialog | — | System alerts and errors | **Not implemented** | High | Planned |

---

## Status

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `Badge` | `components/ui/premium-badge.tsx` | Status labels | Clients, Projects, Tasks | Critical | Complete |
| Badge: `success` | premium-badge | `bg-green-50 text-green-700` | Client active status | High | Complete |
| Badge: `secondary` | premium-badge | `bg-secondary text-secondary-foreground` | Client inactive status | Medium | Complete |
| Badge: `outline` | premium-badge | `border border-border text-foreground` | Project status with dot | High | Complete |
| Badge: `primary` | premium-badge | `bg-primary/10 text-primary` | — | Medium | Complete |
| Badge: `destructive` | premium-badge | `bg-destructive/10 text-destructive` | — | Medium | Complete |
| Badge: `warning` | premium-badge | `bg-yellow-50 text-yellow-700` | — | Low | Complete |
| Badge: `default` | premium-badge | `border border-border bg-background` | — | Low | Complete |
| Online indicator | Inline | `h-2.5 w-2.5 rounded-full bg-emerald-500` | Sidebar logo, user avatar | Medium | Complete |
| Severity dot | Inline | `h-2 w-2 rounded-full bg-{color}` | Dashboard Needs Attention | Medium | Complete |
| Column dot | Inline | `h-2 w-2 rounded-full bg-{color}` | Kanban columns, project status | Medium | Complete |
| Notification dot | Inline | `h-2 w-2 rounded-full bg-primary ring-2 ring-background` | TopNav bell | Low | Complete |
| Priority label | Inline | `text-[10px] font-semibold uppercase tracking-wider text-{color}` | Kanban cards | Medium | Complete |

---

## Feedback

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Toast | — | Temporary notification message | **Not implemented** | High | Planned |
| Snackbar | — | Action confirmation with undo | **Not implemented** | Medium | Planned |
| Banner | — | Persistent page-level messages | **Not implemented** | Medium | Planned |

---

## Charts

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Sparkline (SVG) | `dashboard/content.tsx` | Inline area chart in revenue card | Dashboard | Low | Complete |
| Area chart | — | Full interactive area chart | **Not implemented** | High | Planned |
| Bar chart | — | Bar chart for comparisons | **Not implemented** | High | Planned |
| Pie/Donut chart | — | Proportion visualization | **Not implemented** | Medium | Planned |
| Line chart | — | Time series data | **Not implemented** | High | Planned |

---

## AI Components

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| AI Insights card | `dashboard/content.tsx` | Dark-themed insight list | Dashboard | Low | Complete |
| AI Sort button | `tasks/content.tsx` | Sparkles icon + "AI Sort" label | Tasks header | Low | Complete |
| AI Sparkles badge | Inline | `h-6 w-6 rounded-md bg-gradient-to-br from-violet-500 to-indigo-600` with `Sparkles` icon | AI Insights, AI Sort | Medium | Complete |
| AI chat interface | — | Conversational AI interaction | **Not implemented** | High | Planned |
| AI suggestion cards | — | Inline AI recommendations | **Not implemented** | High | Planned |
| AI streaming indicator | — | Typing/thinking animation | **Not implemented** | Medium | Planned |

---

## Timeline

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Activity feed | `dashboard/content.tsx` | Recent activity list | Dashboard | Medium | Complete |
| Timeline | — | Vertical timeline with nodes | **Not implemented** | Medium | Planned |

---

## Search

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| TopNav search trigger | `top-nav.tsx` | `⌘K` search button | TopNav | Critical | Complete |
| Page filter input | Content files | Per-page search/filter with icon | Clients, Projects, Tasks | High | Complete |
| Command palette | — | Full-screen search overlay | **Not implemented** | High | Planned |

---

## Filters

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Filter tabs | Inline | Text button group for status filtering | Clients, Projects | High | Complete |
| Date range filter | — | Calendar-based date range picker | **Not implemented** | Medium | Planned |
| Dropdown filter | — | Select-based filter | **Not implemented** | Medium | Planned |
| Multi-select filter | — | Tag-based multi-filter | **Not implemented** | Low | Planned |

---

## Kanban

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Kanban column | `tasks/content.tsx` | Column with header + task list | Tasks | Medium | Complete |
| Kanban card | `tasks/content.tsx` | Draggable task card | Tasks | Medium | Complete |
| Kanban empty column | `tasks/content.tsx` | Dashed border empty state | Tasks | Low | Complete |
| Kanban drag handle | `tasks/content.tsx` | `GripVertical` icon on hover | Tasks | Low | Complete |
| Kanban column header | `tasks/content.tsx` | Dot + label + count + menu | Tasks | Low | Complete |

---

## Typography

| Element | Source | Purpose | Used In | Reuse | Status |
|---------|--------|---------|---------|-------|--------|
| Page title | Inline | `text-2xl font-semibold tracking-tight` | All pages | Critical | Complete |
| Page subtitle | Inline | `text-sm text-muted-foreground mt-1` | All pages | Critical | Complete |
| Section label | Inline | `text-xs font-semibold text-muted-foreground uppercase tracking-wider` | Projects, Dashboard | High | Complete |
| Sidebar group label | `sidebar.tsx` | `text-[10px] font-semibold tracking-[0.08em] uppercase text-muted-foreground/60` | Sidebar | Medium | Complete |
| Card heading | Inline | `text-sm font-semibold text-foreground` | Dashboard sections, sidebar items | Critical | Complete |
| Metric value | Inline | `text-2xl font-semibold tracking-tight font-mono` | Dashboard metrics | Medium | Complete |
| Metadata text | Inline | `text-xs text-muted-foreground` | Timestamps, counts | Critical | Complete |
| Fine print | Inline | `text-[11px] text-muted-foreground` | Subtask counts | Low | Complete |
| Priority label | Inline | `text-[10px] font-semibold uppercase tracking-wider text-{color}` | Kanban cards | Low | Complete |
| `kbd` hint | Inline | `h-5 min-w-5 px-1.5 rounded-md bg-background border border-border text-[10px] font-mono` | TopNav, Dashboard | Medium | Complete |

---

## Utility Components

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `cn()` | `lib/utils.ts` | Class name merging (clsx + tailwind-merge) | Everywhere | Critical | Complete |
| Page container variants | `lib/animations.ts` | `pageContainerVariants` | All content pages | Critical | Complete |
| Page item variants | `lib/animations.ts` | `pageItemVariants` | All content pages | Critical | Complete |
| Sidebar variants | `lib/animations.ts` | `sidebarVariants` (defined, not used directly) | — | Low | Complete |
| Modal variants | `lib/animations.ts` | `modalVariants` (defined, used by premium-modal) | Modal | High | Complete |
| Backdrop variants | `lib/animations.ts` | `backdropVariants` | Modal | High | Complete |
| Dropdown variants | `lib/animations.ts` | `dropdownVariants` | Not yet used | Medium | Complete |
| Toast variants | `lib/animations.ts` | `toastVariants` | Not yet used | Medium | Complete |
| Skeleton variants | `lib/animations.ts` | `skeletonVariants` | Not yet used | Medium | Complete |
| Stagger container | `lib/animations.ts` | `staggerContainer` | Not yet used | Low | Complete |
| Stagger item | `lib/animations.ts` | `staggerItem` | Not yet used | Low | Complete |
| Hover elevation | `lib/animations.ts` | `hoverElevation` | Not yet used | Low | Complete |
| Button press scale | `lib/animations.ts` | `buttonPressScale` | Not yet used | Low | Complete |
| Avatar/initials pattern | Inline | Gradient circle with initials | All pages | Critical | Complete |
| Truncate pattern | Inline | `truncate` class on text | Tables, cards, lists | High | Complete |

---

## Loading Components

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Button spinner | `premium-button.tsx` | SVG spinning circle inside button | Button `isLoading` state | High | Complete |
| Auth spinner | Auth pages | `w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin` | Auth submit buttons | Medium | Complete |
| Skeleton loader | — | Shimmer placeholder | **Not implemented** | High | Planned |

---

## Empty States

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Kanban empty column | `tasks/content.tsx` | "No tasks" dashed border | Tasks kanban | Low | Complete |
| List empty state | — | Illustration + message + CTA | **Not implemented** for lists | High | Planned |
| Search empty state | — | "No results found" | **Not implemented** | Medium | Planned |
| Page empty state | — | First-use onboarding | **Not implemented** | Medium | Planned |

---

## Error States

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Input error | `premium-input.tsx` | Red border + error message text | Forms | High | Complete |
| Form validation | — | Inline error messages | **Not implemented** (only visual states) | High | Planned |
| 404 page | Next.js default | Page not found | `/_not-found` | Medium | Complete (default) |
| 500 page | Next.js default | Server error | Auto-generated | Medium | Complete (default) |
| Custom 404 | — | Branded error page | **Not implemented** | Medium | Planned |
| Custom 500 | — | Branded error page | **Not implemented** | Medium | Planned |
| Network error | — | Offline/connection error | **Not implemented** | Medium | Planned |
