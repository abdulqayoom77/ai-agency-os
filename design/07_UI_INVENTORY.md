# 07 — UI Inventory

Version: 2.1
Last Updated: 2026-07-12
Status: Active

---

Complete inventory of every reusable UI element in AI Agency OS. Organized by category.

**Legend:**
- Status: **Complete** = implemented | **In Progress** = being built | **Planned** = designed but not built
- Reuse Priority: **Critical** = used on every page | **High** = used on most pages | **Medium** = used on some pages | **Low** = niche usage

---

## Layout

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `AppLayout` | `components/layout/dashboard-layout.tsx` | App shell: sidebar + top-nav + content area | All dashboard pages | Critical | Complete |
| `Sidebar` | `components/ui/sidebar.tsx` | Collapsible navigation sidebar | AppLayout | Critical | Complete |
| `TopNav` | `components/layout/top-navigation.tsx` | Breadcrumb, search, global actions | AppLayout | Critical | Complete |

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
| `FormField` | `components/shared/form-field.tsx` | Label + input + error wrapper | All forms | High | In Progress |
| Modal form pattern | Dialog component + content files | Create/edit forms inside modals | Clients, Projects, Tasks | High | Complete |
| Auth form pattern | `app/auth/*/page.tsx` | Full-page auth forms | Login, Register, Forgot Password | Medium | Complete |
| Form field pattern | Inline | `label + Input` with `space-y-1.5` spacing | All forms | High | Complete (to migrate) |
| Password strength indicator | `register/page.tsx` | 3-segment bar + text label | Register | Low | Complete |
| Checkbox pattern | Auth pages | `h-4 w-4 rounded border-border` | Login (remember me), Register (terms) | Medium | Complete |

---

## Buttons

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `Button` | `components/ui/button.tsx` | Primary interactive element | Everywhere | Critical | Complete |
| Button: `default` | button.tsx | Primary CTA — `bg-primary` | Page headers, modal footers | Critical | Complete |
| Button: `secondary` | button.tsx | Secondary action — `bg-secondary` | — | Medium | Complete |
| Button: `outline` | button.tsx | Tertiary action — border + bg | AI Sort, Cancel buttons | High | Complete |
| Button: `ghost` | button.tsx | Toolbar action — transparent | — | Medium | Complete |
| Button: `destructive` | button.tsx | Delete/remove — `bg-destructive/10` | — | Medium | Complete |
| Button: `link` | button.tsx | Inline text action — underline | — | Low | Complete |
| Button size: `default` | button.tsx | `h-8` standard | Form submissions | High | Complete |
| Button size: `xs` | button.tsx | `h-6` compact | — | Low | Complete |
| Button size: `sm` | button.tsx | `h-7` compact | Page header CTAs | Critical | Complete |
| Button size: `lg` | button.tsx | `h-9` large | Hero CTAs | Low | Complete |
| Button size: `icon` | button.tsx | `size-8` icon-only | — | Medium | Complete |
| Button size: `icon-xs` | button.tsx | `size-6` small icon | — | Low | Complete |
| Button size: `icon-sm` | button.tsx | `size-7` medium icon | — | Medium | Complete |
| Button size: `icon-lg` | button.tsx | `size-9` large icon | — | Low | Complete |
| Auth submit button | Auth pages | Full-width primary button with arrow | Login, Register, Forgot Password | Medium | Complete |
| Inline text link | Auth pages | `text-primary font-medium hover:text-primary/80` | "Get started", "Sign in", "Forgot password?" | Medium | Complete |

---

## Inputs

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `Input` | `components/ui/input.tsx` | Text input with error support | All forms, search filters | Critical | Complete |
| Input: default | input.tsx | `h-8 border border-input bg-transparent` | Modal forms | High | Complete |
| Input: filter | input.tsx | `h-8 bg-muted/50 border-0 pl-9` | Page search/filter | High | Complete |
| Input: error state | input.tsx | `border-destructive focus-visible:ring-destructive` | Form validation | High | Complete |
| Input: disabled state | input.tsx | `disabled:opacity-50 disabled:bg-input/50` | Loading states | Medium | Complete |
| `Textarea` | `components/ui/textarea.tsx` | Multi-line text input | **In Progress** | High | In Progress |
| `Select` | `components/ui/select.tsx` | Dropdown select | **In Progress** | High | In Progress |

---

## Cards

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `Card` | `components/ui/card.tsx` | Base card container | Everywhere | Critical | Complete |
| `CardHeader` | card.tsx | Title area with grid layout | — | Medium | Complete |
| `CardContent` | card.tsx | Body content | Everywhere | Critical | Complete |
| `CardFooter` | card.tsx | Action area with border-top | — | Low | Complete |
| `CardTitle` | card.tsx | Heading text | — | Low | Complete |
| `CardDescription` | card.tsx | Subtext | — | Low | Complete |
| `CardAction` | card.tsx | Right-aligned action area | — | Low | Complete |
| Card: standard | Inline pattern | `ring-1 ring-foreground/10` | Dashboard, lists | Critical | Complete |
| Card: interactive | Inline pattern | Standard + `hover:shadow-md cursor-pointer` | Metric cards, project cards | High | Complete |
| Card: hero | Inline pattern | `bg-gradient-to-br ... shadow-2xl shadow-primary/25` | Revenue card | Low | Complete |
| Card: AI panel | Inline pattern | `bg-gradient-to-br from-[#141416] to-[#1a1a1e]` | AI Insights | Low | Complete |
| Card: table wrapper | Inline pattern | `ring-1 ring-foreground/10 overflow-hidden` | Client table | High | Complete |

---

## Tables

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `Table` | `components/ui/table.tsx` | Table container with overflow scroll | Clients | High | In Progress |
| `TableHeader` | table.tsx | Header row — `bg-muted border-b` | Clients | High | In Progress |
| `TableBody` | table.tsx | Body container | Clients | High | In Progress |
| `TableRow` | table.tsx | Row — `hover:bg-muted/50 duration-100` | Clients | High | In Progress |
| `TableHead` | table.tsx | Header cell — `h-12 px-4 py-3 font-semibold` | Clients | High | In Progress |
| `TableCell` | table.tsx | Data cell — `px-4 py-3` | Clients | High | In Progress |
| `TableFooter` | table.tsx | Footer row | Not used | Low | In Progress |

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
| `Dialog` | `components/ui/dialog.tsx` | State provider (context) | Clients, Projects, Tasks | Critical | In Progress |
| `DialogTrigger` | dialog.tsx | Opens dialog (supports `asChild`) | Clients, Projects, Tasks | Critical | In Progress |
| `DialogContent` | dialog.tsx | Overlay + animated panel | Clients, Projects, Tasks | Critical | In Progress |
| `DialogHeader` | dialog.tsx | Title bar with border | Clients, Projects, Tasks | Critical | In Progress |
| `DialogTitle` | dialog.tsx | Heading text | Clients, Projects, Tasks | Critical | In Progress |
| `DialogClose` | dialog.tsx | Close button (supports `asChild`) | Clients, Projects, Tasks | Critical | In Progress |
| `DialogBody` | dialog.tsx | Form content area | Clients, Projects, Tasks | Critical | In Progress |
| `DialogFooter` | dialog.tsx | Action buttons area | Clients, Projects, Tasks | Critical | In Progress |
| Add Client modal | `clients/content.tsx` | Create new client form | Clients | Medium | Complete |
| New Project modal | `projects/content.tsx` | Create new project form | Projects | Medium | Complete |
| New Task modal | `tasks/content.tsx` | Create new task form | Tasks | Medium | Complete |

---

## Dialogs

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `Dialog` | `components/ui/dialog.tsx` | Focused overlay for forms/confirmations | Clients, Projects, Tasks | Critical | In Progress |
| Confirmation dialog | `components/clients/confirm-dialog.tsx` | Destructive action confirmation | Clients | High | Complete (to migrate) |
| Alert dialog | — | System alerts and errors | **Planned** | High | Planned |

---

## Status

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `Badge` | `components/ui/badge.tsx` | Status labels | Clients, Projects, Tasks | Critical | In Progress |
| Badge: `success` | badge.tsx | `bg-green-50 text-green-700` | Client active status | High | In Progress |
| Badge: `secondary` | badge.tsx | `bg-secondary text-secondary-foreground` | Client inactive status | Medium | In Progress |
| Badge: `outline` | badge.tsx | `border border-border text-foreground` | Project status with dot | High | In Progress |
| Badge: `primary` | badge.tsx | `bg-primary/10 text-primary` | — | Medium | In Progress |
| Badge: `destructive` | badge.tsx | `bg-destructive/10 text-destructive` | — | Medium | In Progress |
| Badge: `warning` | badge.tsx | `bg-yellow-50 text-yellow-700` | — | Low | In Progress |
| Badge: `default` | badge.tsx | `border border-border bg-background` | — | Low | In Progress |
| Online indicator | Inline | `h-2.5 w-2.5 rounded-full bg-emerald-500` | Sidebar logo, user avatar | Medium | Complete |
| Severity dot | Inline | `h-2 w-2 rounded-full bg-{color}` | Dashboard Needs Attention | Medium | Complete |
| Column dot | Inline | `h-2 w-2 rounded-full bg-{color}` | Kanban columns, project status | Medium | Complete |
| Notification dot | Inline | `h-2 w-2 rounded-full bg-primary ring-2 ring-background` | TopNav bell | Low | Complete |
| Priority label | Inline | `text-[10px] font-semibold uppercase tracking-wider text-{color}` | Kanban cards | Medium | Complete |

---

## Feedback

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| Toast | `components/ui/sonner.tsx` | Temporary notification message | — | High | Complete |
| `Alert` | `components/shared/alert.tsx` | Inline error/success/info messages | Forms, pages | High | In Progress |
| Banner | — | Persistent page-level messages | **Planned** | Medium | Planned |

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
| `Skeleton` | `components/ui/skeleton.tsx` | Shimmer placeholder | — | High | Complete |
| Button spinner | Button component | SVG spinning circle inside button | Button loading state | High | Complete |
| Auth spinner | Auth pages | `w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin` | Auth submit buttons | Medium | Complete |

---

## Empty States

| Component | Source | Purpose | Used In | Reuse | Status |
|-----------|--------|---------|---------|-------|--------|
| `EmptyState` | `components/shared/empty-state.tsx` | Icon + title + description + action | Lists, tables | High | In Progress |
| Kanban empty column | `components/tasks/content.tsx` | "No tasks" dashed border | Tasks kanban | Low | Complete |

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
