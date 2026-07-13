# 02 — Component System

Version: 4.0
Last Updated: 2026-07-12
Status: Active

---

Every reusable component in AI Agency OS. For each component: purpose, variants, states, sizes, accessibility, and developer notes.

**For animation timing, hover states, and micro-interactions, see `08_INTERACTION_PATTERNS.md`.**
**For sidebar-specific patterns, see `09_SIDEBAR_PATTERNS.md`.**

Components are organized by source:

- **UI Primitives** (`components/ui/`) — Base UI building blocks (Button, Card, Input, etc.)
- **Layout** (`components/layout/`) — App shell components
- **Shared** (`components/shared/`) — Reusable application components
- **Page Content** (`components/*/content.tsx`) — Page-specific composite components

---

## Table of Contents

- [Buttons](#buttons)
- [Inputs](#inputs)
- [Badges](#badges)
- [Cards](#cards)
- [Tables](#tables)
- [Modal / Dialog](#modal--dialog)
- [Sidebar](#sidebar)
- [Top Navigation](#top-navigation)
- [Search / Command Palette](#search--command-palette)
- [Filter Tabs](#filter-tabs)
- [Kanban Cards](#kanban-cards)
- [Progress Bars](#progress-bars)
- [AI Panels](#ai-panels)
- [Page Header](#page-header)
- [Avatar / Initials](#avatar--initials)
- [Skeleton](#skeleton)
- [Empty State](#empty-state)
- [Status Indicators](#status-indicators)
- [Tooltip / Keyboard Hints](#tooltip--keyboard-hints)
- [Client Side Panel](#client-side-panel)
- [Activity Feed](#activity-feed)
- [Metric Cards](#metric-cards)
- [Modal Forms](#modal-forms)

---

## Buttons

**Source:** `components/ui/button.tsx`

**Purpose:** Primary interactive element for actions.

### Variants

| Variant | Class | Usage |
|---------|-------|-------|
| `default` | `bg-primary text-primary-foreground hover:bg-primary/80` | Primary CTA (New Project, Add Client) |
| `secondary` | `bg-secondary text-secondary-foreground hover:bg-secondary/80` | Secondary actions |
| `outline` | `border-border bg-background hover:bg-muted` | Tertiary actions, AI Sort |
| `ghost` | `hover:bg-muted hover:text-foreground` | Toolbar actions, icon buttons |
| `destructive` | `bg-destructive/10 text-destructive hover:bg-destructive/20` | Delete, remove |
| `link` | `text-primary underline-offset-4 hover:underline` | Inline text actions |

### Sizes

| Size | Height | Padding | Usage |
|------|--------|---------|-------|
| `default` | `h-8` | `px-2.5` | Standard button |
| `xs` | `h-6` | `px-2 text-xs` | Compact buttons |
| `sm` | `h-7` | `px-2.5 text-[0.8rem]` | Page header CTAs |
| `lg` | `h-9` | `px-2.5` | Hero CTAs |
| `icon` | `size-8` | `p-0` | Icon-only toolbar buttons |
| `icon-xs` | `size-6` | `p-0` | Small icon buttons |
| `icon-sm` | `size-7` | `p-0` | Medium icon buttons |
| `icon-lg` | `size-9` | `p-0` | Large icon buttons |

### States

- **Loading:** Shows spinning SVG spinner. Button is `disabled`.
- **Disabled:** `disabled:opacity-50` + `disabled:pointer-events-none`.
- **Active:** `active:translate-y-px` (1px press down).
- **Focus:** `focus-visible:ring-3 focus-visible:ring-ring/50`.
- **Hover:** Color shifts via `hover:bg-{variant}/80` or `/20`.
- **Transition:** `transition-colors duration-150` (fast, 150ms).

**For complete timing and easing details, see `08_INTERACTION_PATTERNS.md`.**

### When to Use

- CTA actions (add, create, save, submit)
- Form submissions
- Navigation actions

### When NOT to Use

- For links (use `<Link>` with `text-primary` styling)
- For toggle states (use custom toggle pattern)

### Developer Notes

- The button uses `@base-ui/react/button` as the base primitive.
- Buttons use `rounded-lg` radius (8px).
- The `isLoading` prop is not built-in — handle loading state manually with `disabled`.
- Buttons support a polymorphic `render` prop for custom elements (e.g., `<Link>`).

---

## Inputs

**Source:** `components/ui/input.tsx`

**Purpose:** Text input for forms and filters.

### Variants

| Variant | Class | Usage |
|---------|-------|-------|
| Default | `border border-input bg-transparent` | Modal forms, auth forms |
| Filter | `bg-muted/50 border-0` | Page-level search/filter inputs (via className override) |

### Sizes

| Size | Height | Usage |
|------|--------|-------|
| Default | `h-8` | Standard form input |
| Compact | `h-8` (via className) | Search/filter inputs |

### States

- **Default:** `bg-transparent border border-input`
- **Focus:** `focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50`
- **Error:** `border-destructive focus-visible:ring-destructive`
- **Disabled:** `disabled:opacity-50 disabled:bg-input/50`
- **Dark:** `dark:bg-input/30`

### Props

| Prop | Type | Description |
|------|------|-------------|
| `error` | `boolean` | Shows red border and ring (via `aria-invalid`) |

### When to Use

- Form fields (name, email, password, etc.)
- Search/filter inputs (with `pl-9` for icon prefix)
- Date inputs (with `type="date"`)

### When NOT to Use

- For display-only text (use `<span>` or `<p>`)
- For command palette search (that is a separate pattern)

### Developer Notes

- The input uses `@base-ui/react/input` as the base primitive.
- Inputs use `rounded-lg` radius (8px).
- Search inputs have an absolutely positioned `Search` icon from lucide-react with `pl-9`.
- Inputs have `text-base` on mobile, `md:text-sm` on desktop.

---

## Badges

**Source:** `components/ui/badge.tsx`

**Purpose:** Status labels, category tags, inline indicators.

### Variants

| Variant | Class | Usage |
|---------|-------|-------|
| `default` | `border border-border bg-background text-foreground` | Neutral badge |
| `primary` | `bg-primary/10 text-primary border-primary/20` | Primary highlight |
| `secondary` | `bg-secondary text-secondary-foreground border-secondary` | Subdued |
| `success` | `bg-green-50 text-green-700 border-green-200` | Active status |
| `destructive` | `bg-destructive/10 text-destructive border-destructive/20` | Error, inactive |
| `warning` | `bg-yellow-50 text-yellow-700 border-yellow-200` | Warning states |
| `outline` | `border border-border text-foreground` | Status dots with text |

### Sizes

Default size: `px-2 py-0.5 text-xs`. Override via className.

### Usage Patterns

- **Client status:** `<Badge variant="success">Active</Badge>`, `<Badge variant="secondary">Inactive</Badge>`
- **Project status:** `<Badge variant="outline"><span className="h-1.5 w-1.5 rounded-full bg-blue-500 mr-1.5" />In Progress</Badge>`
- **Task priority:** Inline text, not badges (see Kanban Cards)

### Developer Notes

- Badges use `rounded-md` radius.
- Always use `text-xs` (12px) for badge text.
- Status badges with dots: Use a `span` with `h-1.5 w-1.5 rounded-full` before the text.

---

## Cards

**Source:** `components/ui/card.tsx`

**Purpose:** Content containers for grouped information.

### Parts

| Part | Purpose |
|------|---------|
| `Card` | Outer container |
| `CardHeader` | Title area with grid layout |
| `CardContent` | Body content |
| `CardFooter` | Action area with border-top |
| `CardTitle` | Heading text |
| `CardDescription` | Subtext |
| `CardAction` | Right-aligned action area |

### Default Pattern

```tsx
<Card>
  <CardContent>
    {/* content */}
  </CardContent>
</Card>
```

### Card Patterns Used

| Pattern | Class | Usage |
|---------|-------|-------|
| Standard | `ring-1 ring-foreground/10` | Default card state |
| Interactive | `ring-1 ring-foreground/10 hover:shadow-md transition-all duration-200 cursor-pointer` | Metric cards, project cards |
| Hero | `bg-gradient-to-br from-[#5046e5] via-[#6366f1] to-[#7c3aed] text-white shadow-2xl shadow-primary/25` | Revenue card |
| AI Panel | `bg-gradient-to-br from-[#141416] to-[#1a1a1e] border border-border` | AI Insights card |
| Table Container | `ring-1 ring-foreground/10 overflow-hidden` | Wraps Table component |

### Developer Notes

- Cards use `rounded-xl` (12px) radius by default.
- Cards use `ring-1 ring-foreground/10` for subtle border elevation (not `border-0 bg-card shadow-sm`).
- Cards use CSS custom properties: `--card-spacing:--spacing(4)` for padding.
- Content padding is `p-6` standard, `p-5` for compact cards (via `size="sm"` prop).
- `CardHeader` uses `@container/card-header` for responsive grid layout.

---

## Tables

**Source:** `components/ui/table.tsx`

**Purpose:** Structured data display for lists of entities.

### Parts

| Part | Default Styling |
|------|----------------|
| `Table` | `w-full caption-bottom text-sm` |
| `TableHeader` | `border-b border-border bg-muted` |
| `TableBody` | Last row has no border |
| `TableRow` | `border-b border-border hover:bg-muted/50 duration-100` |
| `TableHead` | `h-12 px-4 py-3 text-left font-medium` |
| `TableCell` | `px-4 py-3 align-middle` |

### Usage Pattern

```tsx
<Card className="ring-1 ring-foreground/10 overflow-hidden">
  <Table>
    <TableHeader>
      <TableRow className="border-b border-border hover:bg-transparent">
        <TableHead className="text-xs font-medium text-muted-foreground">Column</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {items.map((item) => (
        <TableRow key={item.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30 cursor-pointer group">
          <TableCell>...</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</Card>
```

### Developer Notes

- Table is wrapped in a Card with `overflow-hidden`.
- `TableRow` hover: `hover:bg-muted/30` (lighter than default `hover:bg-muted/50`).
- Row animation: Optional `motion.tr` with staggered opacity entrance.
- Action column: `opacity-0 group-hover:opacity-100` for show-on-hover pattern.
- `overflow-x-auto` on the wrapper for horizontal scroll on mobile.

---

## Modal / Dialog

**Source:** `components/ui/dialog.tsx`

**Purpose:** Focused overlay for forms and confirmations.

### Architecture

The dialog uses a compound component pattern with React Context:

```
Dialog (state provider)
  ├── DialogTrigger (opens dialog)
  ├── DialogContent (overlay + panel)
  │     ├── DialogHeader (title bar)
  │     ├── DialogBody (form content)
  │     └── DialogFooter (actions)
  └── DialogClose (close button / action)
```

### Animation

- **Backdrop:** Fade in/out (`opacity 0 → 1`, 200ms enter, 150ms exit)
- **Panel:** Scale + fade (`scale 0.95 → 1`, 200ms enter, 150ms exit)

### Props

| Prop | Type | Description |
|------|------|-------------|
| `Dialog.open` | `boolean` | Controlled open state |
| `Dialog.onOpenChange` | `(open: boolean) => void` | Controlled state handler |
| `DialogTrigger.asChild` | `boolean` | Render as child element |
| `DialogClose.asChild` | `boolean` | Render as child element |

### Sizing

- Default: `max-w-md` (448px)
- Centered: `fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2`

### Behavior

- Close on backdrop click
- Close on Escape key
- Focus trapped within dialog
- `z-50` stacking context

### Usage Pattern

```tsx
<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogTrigger asChild>
    <Button size="sm" className="h-7">
      <Plus className="size-4 mr-1.5" />
      Add Item
    </Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Create New</DialogTitle>
      <DialogClose />
    </DialogHeader>
    <DialogBody className="space-y-4">
      {/* form fields */}
    </DialogBody>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">Cancel</Button>
      </DialogClose>
      <Button onClick={handleSubmit}>Create</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### When to Use

- Creating new entities (Add Client, New Project, New Task)
- Confirming destructive actions
- Quick-edit forms

### When NOT to Use

- For detailed views (use Client Side Panel or separate pages)
- For notifications (use toast pattern via sonner)

### Developer Notes

- The dialog uses `@base-ui/react/dialog` as the base primitive (same as Sheet).
- Backdrop: `fixed inset-0 z-50 bg-black/60 backdrop-blur-sm`.
- Content: `fixed z-50 bg-popover text-popover-foreground text-sm shadow-lg rounded-xl`.
- Focus trap is handled by @base-ui/react automatically.
- Escape key handling is built-in.

---

## Sidebar

**Source:** `components/layout/sidebar.tsx`
**Detailed Spec:** See `09_SIDEBAR_PATTERNS.md` for complete specification.

**Purpose:** Primary navigation. Always visible. Collapsible.

### Dimensions

| State | Width |
|-------|-------|
| Expanded | 256px (16rem) |
| Collapsed | 64px (4rem) |
| Mobile | 288px (18rem) |

### Animation

Spring animation: `stiffness: 400, damping: 35`. This produces a crisp, responsive collapse.

### Structure

```
+----------------------------------+
| Logo + Brand Name                |  <- Header (h-14)
+----------------------------------+
| WORKSPACE                        |  <- Section labels (text-[10px])
|   [pill] Dashboard               |  <- Active nav item with animated indicator
|     Clients                      |
|     Projects                     |
|     Tasks                        |
| INTELLIGENCE                     |
|     AI Assistant                 |
+----------------------------------+
|     Settings                     |  <- Bottom nav
+----------------------------------+
| [Avatar] Abdul Qayoom            |  <- User profile
|          abdul@agency.com        |
+----------------------------------+
```

### Nav Item States

| State | Styling |
|-------|---------|
| Default | `text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground` |
| Active | `bg-sidebar-accent text-sidebar-accent-foreground font-medium` with `motion.div layoutId="sidebar-active"` |
| Disabled | `cursor-not-allowed opacity-50` |
| Hover | `transition-colors duration-150` |

### Active Indicator (Animated Pill)

```tsx
<motion.div
  layoutId="sidebar-active"
  className="absolute inset-0 rounded-md bg-sidebar-accent"
  transition={{ type: "spring", stiffness: 400, damping: 35 }}
/>
```

- Uses Framer Motion `layoutId` for smooth cross-page transitions.
- Spring physics for natural movement.
- Background: `bg-sidebar-accent` (subtle highlight).

### Section Labels

```tsx
<span className="px-2 pb-1 text-[10px] font-semibold tracking-[0.08em] text-muted-foreground/60 uppercase group-data-[collapsible=icon]:hidden">
  WORKSPACE
</span>
```

### Collapse Behavior

- **Logo icon:** Always visible
- **Brand text:** Hidden when collapsed
- **Section labels:** Hidden (replaced by dividers)
- **Nav text:** Hidden (icon-only)
- **User name/email:** Hidden (avatar only)
- **Toggle button:** Visible on hover (`group-hover:opacity-100`)

### Developer Notes

- The sidebar has `group` class for hover visibility of collapse button and logout icon.
- Logo has a green online indicator: `h-2.5 w-2.5 rounded-full bg-emerald-500`.
- User avatar also has a green online indicator.
- Active state uses Framer Motion `layoutId="sidebar-active"` for smooth cross-page transitions.
- Sidebar background: `bg-sidebar` (custom token).
- **See `09_SIDEBAR_PATTERNS.md` for complete specification.**

---

## Top Navigation

**Source:** `components/layout/top-navigation.tsx`

**Purpose:** Breadcrumb, search, global actions.

### Dimensions

- Height: `h-14` (56px)
- Position: `sticky top-0 z-30`
- Background: `bg-background/80 backdrop-blur-xl`
- Border: `border-b border-border`

### Layout

```
+--------------------------------------------------------------+
| [hamburger] |                    [Search... Cmd+K]  [theme]  |
+--------------------------------------------------------------+
```

### Elements

| Element | Details |
|---------|---------|
| Sidebar trigger | `md:hidden` — hamburger button for mobile |
| Search trigger | `bg-muted/50 border border-border/50 rounded-xl` — centered, max-w-md |
| Theme toggle | `p-2 rounded-lg hover:bg-muted` — Sun/Moon icon |

### Developer Notes

- Search trigger is a button, not an input. Clicking it should open a command palette (not yet implemented).
- `Cmd+K` keyboard hint uses `<kbd>` elements.
- Theme toggle is manual — toggles `.dark` class on `<html>`.
- Height reduced from h-16 to h-14 for tighter, more premium feel.

---

## Search / Command Palette

**Source:** TopNav search trigger (command palette not yet implemented)

**Purpose:** Global search across all entities.

### Current Implementation

The search trigger is a styled button in the TopNav:

```tsx
<button className="w-full flex items-center gap-3 px-4 py-2 rounded-xl bg-muted/50 border border-border/50">
  <Search className="h-4 w-4 text-muted-foreground" />
  <span className="text-sm text-muted-foreground flex-1 text-left">Search anything...</span>
  <kbd>⌘</kbd>
  <kbd>K</kbd>
</button>
```

### Future: Command Palette

When implemented, the command palette should:

- Open on `⌘K` / `Ctrl+K`
- Search across clients, projects, tasks
- Show results grouped by type
- Support keyboard navigation (↑↓ to select, Enter to open)
- Use `motion` for open/close animation
- Overlay the entire viewport with backdrop blur

### Per-Page Filter Inputs

Each page (Clients, Projects, Tasks) has a local filter input:

```tsx
<div className="relative flex-1 max-w-sm">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
  <Input placeholder="Filter {entity}..." className="pl-9 h-9 bg-muted/50 border-0" />
</div>
```

---

## Filter Tabs

**Source:** Inline in each page content component.

**Purpose:** Quick filtering of list/table data.

### Pattern

```tsx
<div className="flex items-center gap-1.5">
  {(['all', 'active', 'inactive'] as const).map((filter) => (
    <button
      key={filter}
      className="px-3 py-1.5 text-xs font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-150 capitalize"
    >
      {filter}
    </button>
  ))}
</div>
```

### States

| State | Styling |
|-------|---------|
| Default | `text-muted-foreground` |
| Hover | `text-foreground hover:bg-muted` |
| Active | (Not yet implemented — no visual active state) |

### Filter Sets

| Page | Filters |
|------|---------|
| Clients | all, active, inactive |
| Projects | all, active, review, completed |
| Tasks | (none — uses kanban columns) |

### Developer Notes

- Filter tabs are always positioned to the right of the search input.
- Filter functionality (actual filtering) is not yet wired up — buttons are decorative in prototype.

---

## Kanban Cards

**Source:** `components/tasks/content.tsx`

**Purpose:** Draggable task cards in kanban columns.

### Dimensions

- Card padding: `p-4`
- Card spacing: `space-y-2.5` between cards
- Column min-height: `min-h-[200px]`

### Internal Layout

```
┌──────────────────────────┐
│ URGENT              ⠿    │  ← Priority label (text-[10px] uppercase) + grip handle
│                          │
│ Design homepage wireframes│  ← Title (text-[13px] font-medium)
│ Website Redesign          │  ← Project name (text-xs text-muted-foreground)
│                          │
│ Subtasks  3/5            │  ← Subtask progress
│ ████████░░░░░            │  ← Progress bar
│                          │
│ [AC] Mar 10        💬 2  │  ← Avatar + due date + comments
└──────────────────────────┘
```

### Priority Labels

| Priority | Color | Background |
|----------|-------|-----------|
| Low | `text-zinc-400` | — |
| Medium | `text-blue-500` | — |
| High | `text-amber-500` | — |
| Urgent | `text-rose-500` | — |

### Card States

| State | Styling |
|-------|---------|
| Default | `border-0 bg-card shadow-sm` |
| Hover | `hover:shadow-md transition-all duration-200` |
| Drag handle | `text-muted-foreground/30 group-hover:text-muted-foreground` |

### Empty Column State

```tsx
<div className="flex flex-col items-center justify-center py-8 px-4 rounded-xl border border-dashed border-border/50">
  <p className="text-xs text-muted-foreground">No tasks</p>
</div>
```

### Column Headers

```tsx
<div className="flex items-center justify-between px-1">
  <div className="flex items-center gap-2">
    <div className="h-2 w-2 rounded-full bg-{color}" />
    <h3 className="text-sm font-medium text-foreground">{label}</h3>
    <span className="text-xs text-muted-foreground font-mono">{count}</span>
  </div>
  <button><MoreHorizontal /></button>
</div>
```

| Column | Dot Color |
|--------|----------|
| To Do | `bg-zinc-400` |
| In Progress | `bg-blue-500` |
| Review | `bg-amber-500` |
| Done | `bg-emerald-500` |

---

## Progress Bars

**Source:** Inline in dashboard cards, project cards, kanban cards.

**Purpose:** Visual progress indication.

### Patterns

| Pattern | Height | Class | Usage |
|---------|--------|-------|-------|
| Hero progress | `h-1.5` | `bg-white/10` track, `bg-white/80` fill | Revenue goal |
| Project progress | `h-1.5` | `bg-muted` track, gradient fill | Project cards |
| Compact progress | `h-1` | `bg-muted` track, `bg-muted-foreground/30` fill | List items |
| Subtask progress | `h-1` | `bg-muted` track, `bg-primary/60` fill | Kanban cards |

### Animation

All progress bars animate from 0% to their target width:

```tsx
<motion.div
  initial={{ width: 0 }}
  animate={{ width: `${percent}%` }}
  transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
  className="h-full rounded-full bg-gradient-to-r ..."
/>
```

---

## AI Panels

**Source:** `components/dashboard/content.tsx` (AI Insights card)

**Purpose:** Display AI-generated insights and suggestions.

### Styling

```tsx
<Card className="border-0 bg-gradient-to-br from-[#141416] to-[#1a1a1e] dark:from-[#141416] dark:to-[#1a1a1e] from-white to-gray-50 border border-border shadow-sm overflow-hidden">
```

### Structure

- Header: `Sparkles` icon (violet gradient background) + "AI Insights" title
- Insights: List of `div` with `p-3 rounded-lg bg-muted/30 border border-border/50`
- CTA: `Open AI Studio →` button with `bg-primary/10 text-primary`

### Icon

Always uses `Sparkles` from lucide-react with a small violet gradient badge:

```tsx
<div className="h-6 w-6 rounded-md bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
  <Sparkles className="h-3 w-3 text-white" />
</div>
```

---

## Page Header

**Source:** Inline in each page content component.

**Purpose:** Consistent page title and primary action area.

### Pattern

```tsx
<motion.div variants={pageItemVariants} className="flex items-end justify-between">
  <div>
    <h1 className="text-2xl font-semibold text-foreground tracking-tight">{Page Name}</h1>
    <p className="text-sm text-muted-foreground mt-1">
      {count} {entities} · {activeCount} active
    </p>
  </div>
  <Button size="sm" className="h-9">
    <Plus className="h-4 w-4 mr-1.5" />
    {Action Label}
  </Button>
</motion.div>
```

### Rules

- Title: `text-2xl font-semibold tracking-tight`
- Subtitle: `text-sm text-muted-foreground mt-1`
- CTA button: `size="sm"` with `className="h-9"`
- Layout: `flex items-end justify-between` (baseline alignment)

---

## Avatar / Initials

**Source:** Inline pattern across all pages.

**Purpose:** Visual representation of users, clients, projects without photos.

### Patterns

| Pattern | Size | Class | Usage |
|---------|------|-------|-------|
| Sidebar user | 32px | `h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600` | User profile |
| Client avatar (table) | 36px | `h-9 w-9 rounded-lg bg-gradient-to-br {color}` | Client table rows |
| Client avatar (panel) | 56px | `h-14 w-14 rounded-xl bg-gradient-to-br {color}` | Client detail panel |
| Project avatar | 40px | `h-10 w-10 rounded-lg bg-gradient-to-br {color}` | Project cards |
| Team avatar (stacked) | 24px | `h-6 w-6 rounded-full bg-muted border-2 border-card` | Project team |
| Task assignee | 24px | `h-6 w-6 rounded-full bg-muted` | Kanban cards |

### Rules

- Always show initials, never placeholder images.
- Gradient colors are defined per-client in the data model.
- Stacked avatars: Max 3 visible, use `-space-x-2` overlap.
- Text: `text-xs font-semibold text-white` (on gradient) or `text-[9px] font-medium text-muted-foreground` (on muted).

---

## Skeleton

**Source:** Defined in `lib/animations.ts` as `skeletonVariants`, but not yet used in UI components.

**Purpose:** Loading placeholder for async content.

### Animation

```typescript
export const skeletonVariants = {
  animate: {
    backgroundPosition: ['0% 0%', '100% 0%'],
    transition: {
      duration: 1.5,
      ease: 'linear',
      repeat: Infinity,
    }
  }
}
```

### Future Usage

When implemented, skeleton states should:

- Use `bg-muted` with shimmer animation
- Match the exact dimensions of the content they replace
- Appear for a minimum of 300ms to avoid flash

---

## Empty State

**Source:** Used in kanban columns, planned for other pages.

### Kanban Empty State

```tsx
<div className="flex flex-col items-center justify-center py-8 px-4 rounded-xl border border-dashed border-border/50">
  <p className="text-xs text-muted-foreground">No tasks</p>
</div>
```

### Rules

- Border: `border-dashed border-border/50`
- Padding: `py-8 px-4`
- Text: `text-xs text-muted-foreground`
- Future: Add icon + description + CTA button for richer empty states

---

## Status Indicators

**Source:** Inline patterns.

### Online/Active Dot

```tsx
<div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-500 border-2 border-{background}" />
```

Used on: Sidebar user avatar, sidebar logo, client status.

### Notification Dot

```tsx
<span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
```

Used on: TopNav notification bell.

### Severity Dots

| Severity | Class |
|----------|-------|
| High/Urgent | `bg-rose-500` |
| Medium | `bg-amber-500` |
| Low/Info | `bg-blue-500` |
| Success | `bg-emerald-500` |

---

## Tooltip / Keyboard Hints

**Source:** Inline in TopNav and Dashboard.

### Keyboard Hint Pattern

```tsx
<kbd className="inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-md bg-background border border-border text-[10px] font-mono font-medium text-muted-foreground">
  ⌘
</kbd>
```

Used for: `⌘K` search hint, topnav keyboard hints.

---

## Client Side Panel

**Source:** `components/clients/content.tsx`

**Purpose:** Quick-view details without leaving the list.

### Dimensions

- Width: `w-[400px]`
- Position: `fixed inset-y-0 right-0`
- Z-index: `z-40`
- Background: `bg-card`
- Border: `border-l border-border`
- Shadow: `shadow-2xl`

### Structure

```
┌──────────────────────────────────┐
│ Client Name                 ✕    │  ← h-16 header with close button
├──────────────────────────────────┤
│ [Gradient Avatar]                │
│ Client Name                      │
│ Status Badge                     │
│                                  │
│ 📧 email@example.com             │
│ 📱 +1 (555) 123-4567            │
│                                  │
│ ┌──────────┐ ┌──────────┐       │
│ │ Revenue  │ │ Projects │       │
│ │ $24,500  │ │ 3        │       │
│ └──────────┘ └──────────┘       │
│                                  │
│ QUICK ACTIONS                    │
│ → Open in full view              │
└──────────────────────────────────┘
```

### Animation

```tsx
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
```

### Developer Notes

- Panel is toggled by clicking a table row.
- Clicking the same row again closes the panel.
- Close button uses `✕` text character, not an icon.
- Revenue and Projects use stat cards: `p-4 rounded-xl bg-muted/50`.

---

## Activity Feed

**Source:** `components/dashboard/content.tsx`

**Purpose:** Recent activity timeline on dashboard.

### Pattern

```tsx
<div className="flex items-center gap-3 py-2.5 hover:bg-muted/30 -mx-2 px-2 rounded-lg transition-colors duration-150 cursor-pointer">
  <div className={`h-8 w-8 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
    <Icon className={`h-4 w-4 ${color}`} strokeWidth={2} />
  </div>
  <div className="flex-1 min-w-0">
    <p className="text-sm text-foreground truncate">{text}</p>
    <p className="text-xs text-muted-foreground mt-0.5">{user} · {time}</p>
  </div>
</div>
```

### Activity Types

| Type | Icon | Color | Background |
|------|------|-------|-----------|
| Completed milestone | `CheckCircle2` | `text-emerald-500` | `bg-emerald-500/10` |
| Added client | `Users` | `text-violet-500` | `bg-violet-500/10` |
| AI generated | `Zap` | `text-amber-500` | `bg-amber-500/10` |
| Deadline updated | `Calendar` | `text-blue-500` | `bg-blue-500/10` |

---

## Metric Cards

**Source:** `components/dashboard/content.tsx`

**Purpose:** KPI display on dashboard.

### Pattern

```tsx
<Card className="border-0 bg-card shadow-sm hover:shadow-md transition-all duration-200 group">
  <CardContent className="p-5">
    <div className="flex items-center justify-between mb-3">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <Icon className={`h-4 w-4 ${color}`} strokeWidth={1.75} />
    </div>
    <div className="flex items-baseline gap-2">
      <span className="text-2xl font-semibold text-foreground tracking-tight">{value}</span>
      <span className={`text-xs font-medium ${up ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
        {delta}
      </span>
    </div>
  </CardContent>
</Card>
```

### Current Metrics

| Metric | Value | Delta | Icon | Color |
|--------|-------|-------|------|-------|
| Active Projects | 12 | +3 | `FolderKanban` | `text-blue-500` |
| Total Clients | 24 | +2 | `Users` | `text-violet-500` |
| Tasks Completed | 94% | +5% | `CheckCircle2` | `text-emerald-500` |
| Hours This Week | 32.5 | -2.1 | `Clock` | `text-amber-500` |

---

## Modal Forms

**Source:** Used across Clients, Projects, Tasks pages.

**Purpose:** Create new entities via modal form.

### Standard Fields

| Field | Component | Props |
|-------|-----------|-------|
| Name/Title | `<Input>` | `placeholder`, `value`, `onChange` |
| Description | `<Input>` | `placeholder`, `value`, `onChange` |
| Client | `<Input>` | `placeholder`, `value`, `onChange` |
| Due Date | `<Input type="date">` | `value`, `onChange` |
| Email | `<Input type="email">` | `placeholder`, `value`, `onChange` |
| Phone | `<Input>` | `placeholder`, `value`, `onChange` |

### Form Layout

```tsx
<ModalBody className="space-y-4">
  <div>
    <label className="block text-sm font-medium text-foreground mb-1.5">Field Name</label>
    <Input placeholder="..." value={...} onChange={...} />
  </div>
</ModalBody>
```

### Label Pattern

- Font: `text-sm font-medium text-foreground`
- Spacing: `mb-1.5`
- Layout: Block display

### Footer Pattern

```tsx
<ModalFooter>
  <ModalClose asChild>
    <Button variant="outline">Cancel</Button>
  </ModalClose>
  <Button onClick={handleSubmit} disabled={!requiredField}>
    {Action Label}
  </Button>
</ModalFooter>
```
