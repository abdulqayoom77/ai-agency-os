# Feature Specification

Version: 1.0
Status: Draft

---

# UI Audit Fixes

---

# Objective

Fix the top issues identified in the ui-audit.md report to bring the app from a 5.5/10 to an 8+/10 premium SaaS feel. Focus on three pillars: kill empty space, fix accessibility, and add missing interaction states.

---

# User Story

As a user,
I want the app to feel polished, dense, and responsive like Linear or Stripe,
So that I trust it as a professional tool and enjoy using it daily.

---

# Constraints

- No new npm dependencies (use existing Framer Motion, Lucide, shadcn)
- No database or schema changes
- No new API routes
- Pure UI/UX improvements
- Must pass `npm run build` and `npm run lint`

---

# Implementation Phases

## Phase 1: Critical Layout & Color Fixes

These are the highest-impact, lowest-effort changes. Fix the foundation before adding features.

### 1.1 Fix empty space on every page

**Problem:** 400-600px of dead space below content on all list and detail pages.

**Files to modify:**
- `src/components/layout/dashboard-layout.tsx` — change max-width, reduce padding
- `src/components/shared/page-container.tsx` — change `space-y-8` to `space-y-6`

**Changes:**
- `dashboard-layout.tsx` line 22: change `max-w-[1600px] 2xl:max-w-[90vw]` to `max-w-[1200px] 2xl:max-w-[1400px]`
- `dashboard-layout.tsx` line 22: change `px-4 py-6 md:px-6 md:py-8 lg:px-8 lg:py-10` to `px-4 py-4 md:px-6 md:py-5 lg:px-8 lg:py-6`
- `page-container.tsx` line 19: change `space-y-8` to `space-y-6`

### 1.2 Fix sidebar contrast in dark mode

**Problem:** `--sidebar: oklch(0.13 0.006 264)` is only 0.025 lighter than `--background: oklch(0.105 0.005 264)`.

**File:** `src/app/globals.css`

**Changes:**
- Line 144: change `--sidebar: oklch(0.13 0.006 264)` to `oklch(0.16 0.01 264)`
- Line 151: change `--sidebar-border: oklch(1 0 0 / 10%)` to `oklch(1 0 0 / 14%)`

### 1.3 Fix kanban column height

**Problem:** `min-h-[200px]` creates floating islands at 1440px.

**File:** `src/components/tasks/kanban-column.tsx`

**Changes:**
- Line 32: change `min-h-[200px]` to `min-h-[calc(100vh-280px)]`

### 1.4 Fix accessibility contrast ratios

**Problem:** `text-muted-foreground/60` is below WCAG AA 4.5:1.

**Files to modify (all instances of `/60` and `/40` on text):**
- `src/components/shared/stat-card.tsx` line 57: `/60` to `/80`
- `src/components/clients/client-list.tsx` — all `/60` on stat labels to `/80`
- `src/components/projects/project-list.tsx` — same
- `src/components/tasks/kanban-board.tsx` — same
- `src/components/layout/nav-item.tsx` line 34: `/40` to `/60`
- `src/components/layout/recent-projects.tsx` — `/40` to `/60`
- `src/components/layout/quick-actions.tsx` — `/60` to `/70`
- `src/components/dashboard/upcoming-deadlines.tsx` — `/50` to `/70`
- `src/components/dashboard/recent-activity.tsx` — `/40` to `/60`, `/50` to `/70`

**Rule:** All readable text must be at minimum `text-muted-foreground/70` in dark mode.

---

## Phase 2: Typography & Color Consistency

### 2.1 Standardize page titles

**File:** `src/components/shared/page-header.tsx`

**Changes:**
- Line 24: change `text-2xl font-semibold tracking-tight text-foreground lg:text-3xl` to `text-xl font-semibold tracking-tight text-foreground` (remove lg:text-3xl)

### 2.2 Fix KPI font-mono

**File:** `src/components/shared/stat-card.tsx`

**Changes:**
- Line 29: change `font-mono text-2xl font-semibold tracking-tight text-foreground md:text-3xl` to `text-2xl font-semibold tabular-nums tracking-tight text-foreground md:text-3xl`

### 2.3 Fix hero card shadow and gradient

**File:** `src/components/dashboard/dashboard-hero.tsx`

**Changes:**
- Line 13: change `shadow-2xl shadow-primary/20` to `shadow-lg shadow-primary/15`
- Line 13: change `from-primary via-primary/90 to-[#7c3aed]` to `from-primary/90 to-[#6366f1]` (simpler 2-stop gradient, slightly different hue to differentiate from interactive blue)

### 2.4 Map hardcoded colors to semantic tokens

**Files:**
- `src/components/tasks/kanban-column.tsx` lines 7-10: replace `bg-zinc-400`, `bg-blue-500`, `bg-amber-500`, `bg-emerald-500` with `bg-muted-foreground/40`, `bg-info`, `bg-warning`, `bg-success`
- `src/components/dashboard/upcoming-deadlines.tsx` lines 27-29: replace `text-rose-500 bg-rose-500/10` with `text-destructive bg-destructive/10`, `text-amber-500 bg-amber-500/10` with `text-warning bg-warning/10`
- `src/components/dashboard/recent-activity.tsx` lines 15-28: map `text-primary`, `text-emerald-500`, `text-blue-500`, `text-amber-500` to semantic tokens

### 2.5 Fix card variants for dark mode visibility

**File:** `src/components/ui/card.tsx`

**Changes:**
- Line 7 (elevated): change `ring-border/20` to `ring-border/30`, add `shadow-lg shadow-black/10`
- Line 13 (glass): change `border-white/20` to `border-white/30`

---

## Phase 3: Interaction States

### 3.1 Add table row hover states

**File:** `src/components/clients/client-list.tsx`

**Changes:**
- Find `<TableRow key={client.id} className="group">` and change to `<TableRow key={client.id} className="group hover:bg-muted/30 transition-colors">`

### 3.2 Add kanban card drag affordance

**File:** `src/components/tasks/kanban-card.tsx`

**Changes:**
- Add import: `import { GripVerticalIcon } from "lucide-react"`
- Add to card: wrap Link content in a div with `className="group/card flex items-start gap-2"`
- Add grip icon: `<GripVerticalIcon className="size-3.5 mt-1 text-muted-foreground/30 opacity-0 group-hover/card:opacity-100 transition-opacity shrink-0" />`
- Add to Link: `cursor-grab active:cursor-grabbing` and `hover:shadow-lg hover:-translate-y-0.5`

### 3.3 Add kanban empty state improvement

**File:** `src/components/tasks/kanban-column.tsx`

**Changes:**
- Line 32: add `border-dashed` when `tasks.length === 0`
- Line 35: change `text-xs text-muted-foreground` to `text-sm text-muted-foreground/60`

### 3.4 Add form focus management

**Files:** `src/components/projects/project-form.tsx`, `src/components/clients/client-form.tsx`, `src/components/tasks/task-form.tsx`

**Changes:**
- Add `autoFocus` to the first `<Input>` in each form
- Add `focus-visible:ring-2 focus-visible:ring-primary/50` class to all inputs

### 3.5 Add sidebar spacing consistency

**File:** `src/components/layout/sidebar.tsx`

**Changes:**
- Line 37: change `gap-2` to `gap-1.5`
- Line 64: change `h-2` to `h-1.5`

**File:** `src/components/layout/user-menu.tsx`

**Changes:**
- Line 43: change `pt-2 mt-1` to `pt-1.5`

---

## Phase 4: UX Polish

### 4.1 Add breadcrumbs to detail pages

**New file:** `src/components/shared/breadcrumb-nav.tsx`

Create a simple breadcrumb component:
```tsx
function BreadcrumbNav({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="flex items-center gap-1.5 text-sm text-muted-foreground/60">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-muted-foreground/30">/</span>}
          {item.href ? (
            <Link href={item.href} className="hover:text-foreground transition-colors">{item.label}</Link>
          ) : (
            <span className="text-foreground/80">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
```

**Files to modify:**
- `src/components/clients/client-detail.tsx` — replace back arrow with breadcrumbs: `Dashboard / Clients / {name}`
- `src/components/projects/project-detail.tsx` — same pattern
- `src/components/tasks/task-detail.tsx` — same pattern

### 4.2 Differentiate card variants on detail pages

**Files:**
- `src/components/clients/client-detail.tsx` — add `variant="elevated"` to Contact Information card, keep `variant="default"` for Notes and Activity
- `src/components/projects/project-detail.tsx` — same pattern
- `src/components/tasks/task-detail.tsx` — same pattern

### 4.3 Fix detail page card grid

**Files:** All three detail pages

**Changes:**
- Change `lg:grid-cols-4 2xl:grid-cols-5` to `lg:grid-cols-3`
- Change `gap-4` to `gap-5`

### 4.4 Add sidebar shortcuts for Projects and Tasks

**File:** `src/config/navigation.ts`

**Changes:**
- Add `shortcut: "G P"` to Projects item
- Add `shortcut: "G T"` to Tasks item

---

## Phase 5: Nice-to-Have (if time permits)

### 5.1 Skeleton loading states
- Create `src/components/shared/skeleton-card.tsx` and `skeleton-table.tsx`
- Add to each page's loading state

### 5.2 Page transition animations
- Add subtle fade between routes using Framer Motion `AnimatePresence`

### 5.3 Form loading states
- Add `LoadingIcon` spinner to Create/Submit buttons during submission

---

# Files Modified (Summary)

| File | Phase | Changes |
|------|-------|---------|
| `globals.css` | 1 | Sidebar contrast, border opacity |
| `dashboard-layout.tsx` | 1 | Max-width, padding |
| `page-container.tsx` | 1 | Spacing |
| `page-header.tsx` | 2 | Title size |
| `stat-card.tsx` | 2 | Font-mono to tabular-nums, contrast |
| `dashboard-hero.tsx` | 2 | Shadow, gradient |
| `card.tsx` | 2 | Ring/border visibility |
| `kanban-column.tsx` | 1,2,3 | Height, colors, empty state |
| `kanban-card.tsx` | 3 | Drag affordance |
| `client-list.tsx` | 1,3 | Contrast, hover |
| `project-list.tsx` | 1 | Contrast |
| `kanban-board.tsx` | 1 | Contrast |
| `nav-item.tsx` | 1 | Contrast |
| `recent-projects.tsx` | 1 | Contrast |
| `quick-actions.tsx` | 1 | Contrast |
| `upcoming-deadlines.tsx` | 1,2 | Contrast, semantic colors |
| `recent-activity.tsx` | 1,2 | Contrast, semantic colors |
| `sidebar.tsx` | 3 | Spacing |
| `user-menu.tsx` | 3 | Spacing |
| `client-detail.tsx` | 4 | Breadcrumbs, card variant, grid |
| `project-detail.tsx` | 4 | Breadcrumbs, card variant, grid |
| `task-detail.tsx` | 4 | Breadcrumbs, card variant, grid |
| `navigation.ts` | 4 | Shortcuts |
| `project-form.tsx` | 3 | Focus management |
| `client-form.tsx` | 3 | Focus management |
| `task-form.tsx` | 3 | Focus management |

---

# Verification

After each phase:
1. `npm run build` — must pass
2. `npm run lint` — must pass
3. Visual check: no broken layouts, no missing elements
4. Dark mode check: sidebar visible, text readable, cards have depth
5. Keyboard check: tab through all interactive elements, verify focus rings

---

# Definition of Done

- [ ] Empty space eliminated on all pages
- [ ] Sidebar visible in dark mode (perceivable contrast)
- [ ] All text meets WCAG AA 4.5:1 contrast
- [ ] Table rows have hover state
- [ ] Kanban cards have drag affordance
- [ ] Form inputs auto-focus
- [ ] Breadcrumbs on all detail pages
- [ ] Card variants differentiated on detail pages
- [ ] All hardcoded colors mapped to semantic tokens
- [ ] `npm run build` passes
- [ ] `npm run lint` passes
