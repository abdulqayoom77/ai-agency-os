# Feature Specification

Version: 2.0
Status: Draft

---

# UI/UX Refinements

---

# Objective

The app looks generic and templated despite having a detailed design system. This feature delivers a premium SaaS feel through four pillars:

1. **Sidebar (redesigned)** — Moves from a generic nav list to a dynamic command center with quick actions, recent items, glassmorphism, and a minimal header
2. **Card system (upgraded)** — Gradient accent cards, glass surfaces, visible borders, varied card types per purpose
3. **Whitespace (optimized)** — Intentional density in data areas, not uniform emptiness
4. **Large screens (responsive)** — Fluid layouts beyond 1400px, more columns, more content

---

# User Story

As a user,

I want the app to feel unmistakably premium — like Linear, Notion, or Arc — not like a generic admin template,

So that I trust the product as a professional-grade operating system and enjoy using it every day.

---

# Business Value

- Raises perceived value — premium UI justifies premium pricing
- Sidebar becomes a productivity tool (quick actions, recent items), not just navigation
- Differentiates from every other admin template
- Completes the visual identity started in the design docs

---

# Functional Requirements

## Sidebar Redesign

### Critique of Current Sidebar

1. **Template labels** — "WORKSPACE" and "INTELLIGENCE" are generic all-caps section labels that add noise, not meaning
2. **Dead weight** — `comingSoon` items (AI Assistant, Settings, Calendar) clutter the nav; disabled rows shouldn't appear
3. **No utility** — The sidebar only links; it doesn't show recent projects, quick actions, or dynamic content
4. **Oversized logo area** — 32px icon + full name + useless chevron wastes vertical space
5. **No command palette** — `⌘K` is expected in modern apps; there's no affordance for it
6. **Flat visual** — Solid white `bg-sidebar` with `border-r` is visually forgettable
7. **AI is an afterthought** — A whole "INTELLIGENCE" section for one disabled item

### New Sidebar Structure

```
┌─────────────────────────────────┐
│ ⌘K                    AI Agency │  ← Minimal header, cmd palette hint always visible
│─────────────────────────────────│  ← Subtle gradient fade separator
│                                 │
│ ◉ Dashboard              G D   │  ← Primary nav, no section labels
│ ◉ Clients                 G C   │     Active item = 3px left accent bar (primary)
│ ◉ Projects                     │     Hover = richer bg shift
│ ◉ Tasks                        │     Icons turn primary on active
│                                 │
│─────────────────────────────────│  ← Thin separator
│                                 │
│ ✦ AI Assistant            G A  │  ← Standalone row, no section wrapper
│                                 │     Subtle gradient bg + sparkle emphasis
│                                 │
│─────────────────────────────────│  ← Thin separator
│                                 │
│   → Website Redesign     ──▶   │  ← Recent projects (dynamic, last 3-5)
│   → Mobile App MVP       ──▶   │     text-xs, muted, click → navigate
│   → Brand Guidelines     ──▶   │     No heading label needed
│                                 │
│─────────────────────────────────│  ← Thin separator
│                                 │
│ + New Project                  │  ← Quick actions, inline compact buttons
│ + New Client                   │     Single click → create modal
│ + New Task                     │
│                                 │
│─────────────────────────────────│  ← Thin separator
│                                 │
│ ◐ Avatar  Abdul            ⚙   │  ← User: avatar + name + settings gear
│                                 │     No email (redundant in sidebar)
└─────────────────────────────────┘
```

### Specific Changes

**Visual:**
- Background: `bg-sidebar/80 backdrop-blur-xl border-r border-sidebar-border` (glassmorphism)
- Active indicator: 3px left accent bar (primary color) instead of background pill
- Nav item hover: `hover:bg-sidebar-accent/70` + `hover:scale-[1.02]` on icon
- Active icon: primary color, `strokeWidth={2}` vs default `1.75`
- Separators: thin `h-px bg-sidebar-border/50` with 16px margin

**Content:**
- Remove all `comingSoon` items from nav
- Remove section labels ("WORKSPACE", "INTELLIGENCE")
- Remove email from user menu
- Add "Recent Projects" section (dynamic, last 3-5 projects)
- Add "Quick Actions" section (+ New Project, + New Client, + New Task)
- Header: `⌘K` badge (decorative, links to command palette) + "AI Agency" text only

**Collapse behavior:**
- Collapsed: icons only, user avatar only, quick actions hidden, recent hidden
- Animation: Framer Motion spring (`stiffness: 400, damping: 35`)

## Card System Upgrade

### Current Issues
- Cards use `ring-1 ring-border/50 shadow-sm` — border is nearly invisible
- No visual distinction between card types (metric card looks like table card)
- No gradient or glass surfaces
- Hover effect (`hover:-translate-y-0.5`) is too subtle

### New Card Variants

| Variant | Classes | Usage |
|---------|---------|-------|
| Default | `rounded-xl bg-card ring-1 ring-border/80 shadow-sm` | Standard content cards |
| Elevated | `rounded-xl bg-surface-elevated shadow-md ring-1 ring-border/50` | Cards that need to stand out |
| Gradient Accent | `rounded-xl bg-gradient-to-br from-primary/5 via-primary/2 to-transparent ring-1 ring-primary/10` | Hero cards, metric cards, highlighted sections |
| Glass | `rounded-xl bg-background/80 backdrop-blur-xl ring-1 ring-border/50` | Floating panels, overlay surfaces, AI cards |
| Bordered | `rounded-xl bg-card border border-border/80` | Kanban columns, container cards |

Each variant should have a matching hover state (where interactive):
- Default hover: `hover:shadow-md hover:ring-border`
- Elevated hover: `hover:shadow-lg`
- Gradient hover: `hover:from-primary/8 hover:via-primary/4`
- Glass hover: `hover:bg-background/90`
- Bordered hover: `hover:border-border`

### Card Assignment Per Page

**Dashboard:**
- Hero revenue → Gradient Accent
- KPI cards → Elevated (compact padding `p-4`)
- AI Needs Attention → Glass with amber border accent
- Activity feed → Default
- Upcoming deadlines → Bordered

**Clients:**
- Client cards → Elevated
- Detail metadata cards → Glass (compact)
- Detail activity → Default

**Projects:**
- Project cards → Elevated with gradient header area
- Detail metadata → Glass
- Detail timeline → Default

**Tasks:**
- Kanban columns → Bordered (column container)
- Kanban cards → Elevated with richer hover
- Detail metadata → Glass

## Whitespace Optimization

- List views: reduce row padding from `py-4` to `py-3`
- Detail pages: metadata cards use compact padding (`p-4` instead of `p-6`)
- Kanban: reduce column gap on large screens
- Dashboard KPI cards: use `p-4` (compact) instead of `p-5`
- Section spacing: standardize on `space-y-6` everywhere (remove any `space-y-8`)

## Large Screen Responsiveness

- Change `max-w-[1400px]` → `max-w-[1600px]` for content areas
- Add `2xl:grid-cols-5` or `2xl:grid-cols-6` where appropriate
- Kanban: `2xl:grid-cols-4` stays (4 columns is max), but column width should fill available space
- Sidebar: no auto-collapse on large screens. User controls it.
- Large screens show more items in lists, not more whitespace

---

# Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Performance | All visual effects use GPU properties only (opacity, transform, backdrop-filter). No layout shifts. |
| Accessibility | WCAG AA — 4.5:1 contrast on all new surfaces. backdrop-filter must not trap focus. |
| Responsiveness | Fluid from 375px to 2560px. No horizontal overflow. |
| Consistency | Every card variant reusable. Documented. No one-off treatments. |

---

# Technical Requirements

## No Database Changes

Pure UI/UX feature. No schema, migration, or server action changes.

## Files to Modify

### Sidebar
| File | Change |
|------|--------|
| `src/components/layout/sidebar.tsx` | Restructure: remove sections, add recent/quick-actions slots, glass bg |
| `src/components/layout/nav-item.tsx` | Left accent bar instead of background pill, primary color active icon |
| `src/components/layout/logo.tsx` | Minimal header: `⌘K` badge + "AI Agency" text only |
| `src/components/layout/user-menu.tsx` | Compact: avatar + name + gear. No email. |
| `src/config/navigation.ts` | Remove `comingSoon` items from nav arrays |

### New Sidebar Components
| File | Purpose |
|------|---------|
| `src/components/layout/recent-projects.tsx` | Dynamic list of last 3-5 accessed projects |
| `src/components/layout/quick-actions.tsx` | Inline "+" buttons for creating new items |

### Card System
| File | Change |
|------|--------|
| `src/components/ui/card.tsx` | Add `variant` prop (default/elevated/gradient/glass/bordered) |
| `src/components/shared/stat-card.tsx` | Use gradient accent variant |
| `src/components/dashboard/dashboard-hero.tsx` | Use gradient accent variant |
| `src/components/dashboard/ai-needs-attention.tsx` | Use glass variant |
| `src/components/dashboard/upcoming-deadlines.tsx` | Use bordered variant |
| `src/components/clients/client-list.tsx` | Use elevated variant |
| `src/components/projects/project-card.tsx` | Use elevated variant |
| `src/components/tasks/kanban-column.tsx` | Use bordered variant |
| `src/components/tasks/kanban-card.tsx` | Use elevated variant |
| `src/components/projects/project-detail.tsx` | Glass for metadata cards |
| `src/components/clients/client-detail.tsx` | Glass for metadata cards |
| `src/components/tasks/task-detail.tsx` | Glass for metadata cards |

---

# UI Requirements

## Loading States
- Skeleton states should match their card variant (gradient skeleton for gradient cards)
- Sidebar recent projects: shimmer placeholder while loading

## Empty States
- Recent Projects: "No recent projects" in muted text
- Quick Actions always visible regardless of data state

## Error States
- Sidebar recent projects: silently fail, show nothing
- Card variants must maintain text contrast on error surfaces

---

# Database Changes

None.

---

# API / Server Actions

None new needed. Existing `getProjects` can feed recent projects. Existing create actions power quick actions.

---

# Validation

No new validation needed.

---

# Authorization

No changes.

---

# Testing Plan

- Visual regression: light mode + dark mode at 375/768/1024/1440/1920/2560px
- Sidebar collapse animation smoothness (60fps check)
- Text contrast verification on all new gradient/glass surfaces
- `npm run build` passes
- `npm run lint` passes (zero errors)

---

# Acceptance Criteria

### Sidebar
- [ ] Sidebar uses glassmorphism background (`backdrop-blur-xl`)
- [ ] Active nav item shows 3px left accent bar (primary color, animated)
- [ ] No section labels ("WORKSPACE", "INTELLIGENCE") exist
- [ ] No `comingSoon` items appear in navigation
- [ ] Minimal header shows `⌘K` badge + app name only
- [ ] Recent Projects section shows dynamic content (last 3-5 projects)
- [ ] Quick Actions section has + New Project, + New Client, + New Task
- [ ] Nav icons turn primary color on active, with slightly bolder stroke
- [ ] Hover state has richer bg shift + icon scale
- [ ] Collapse/expand uses spring animation (`stiffness: 400, damping: 35`)
- [ ] User menu shows avatar + name + settings gear (no email)
- [ ] Collapsed state shows icons only, user avatar only

### Cards
- [ ] Card component has variant prop (default/elevated/gradient/glass/bordered)
- [ ] Dashboard hero card uses gradient accent variant
- [ ] Dashboard KPI cards use elevated variant (compact padding)
- [ ] Dashboard AI card uses glass variant
- [ ] Kanban columns use bordered variant
- [ ] Kanban cards use elevated variant with richer hover
- [ ] Client/project cards use elevated variant
- [ ] Detail page metadata cards use glass variant
- [ ] All interactive cards have distinct hover states

### Whitespace & Responsive
- [ ] List rows use `py-3` instead of `py-4`
- [ ] Detail metadata cards use compact padding (`p-4`)
- [ ] Section spacing standardized on `space-y-6`
- [ ] Content max-width increased to `max-w-[1600px]`
- [ ] No layout breaks at any breakpoint (375px - 2560px)
- [ ] All text passes WCAG AA contrast on new surfaces

### Quality
- [ ] Build passes
- [ ] Lint passes (zero errors)
- [ ] No console warnings

---

# Risks

- **Performance**: `backdrop-filter` on sidebar + glass cards simultaneously may strain integrated GPUs. Limit glass to 1-2 surfaces per viewport.
- **Contrast**: Gradient backgrounds can wash out text. Enforce minimum 4.5:1 ratio on all gradient surfaces.
- **Scope**: This touches nearly every file. Keep changes disciplined — each file should have a clear, limited scope of change.
- **Sidebar recent projects**: Adds a data-fetching concern to the layout. Use a simple server component or direct query, not client-side fetching.

---

# Future Enhancements

- AI-generated card backgrounds (subtle, context-aware gradients per client/project)
- User-configurable density (comfortable vs compact mode toggle)
- Full glassmorphism mode toggle
- Sidebar pinning (pin certain projects/items to top of recent)

---

# Definition of Done

- All acceptance criteria satisfied
- Lint passes
- Build passes
- Visual regression reviewed in light + dark mode at all breakpoints
- Documentation updated (CHANGELOG.md)
- Ready for production

---

# Changelog Entry

```
## v0.8.0 — UI/UX Refinements

### Added
- Sidebar glassmorphism (backdrop-blur-xl)
- 3px left accent bar for active nav items (primary color, animated)
- Recent Projects section in sidebar (dynamic, last 3-5 projects)
- Quick Actions section in sidebar (+ New Project, + New Client, + New Task)
- ⌘K badge in sidebar header
- Card variant system: default, elevated, gradient-accent, glass, bordered
- Gradient accent cards for dashboard hero and metrics
- Glass card variant for AI and metadata surfaces
- Large screen responsiveness: max-w-[1600px], extra columns at 2xl+

### Changed
- Sidebar: removed section labels ("WORKSPACE", "INTELLIGENCE")
- Sidebar: removed comingSoon items from navigation
- Sidebar: nav icons turn primary on active with bolder stroke
- Sidebar: richer hover states (bg shift + icon scale)
- Sidebar: user menu compact (no email)
- Sidebar: collapse animation uses spring physics
- Cards: all pages updated to use appropriate card variants
- Whitespace: list rows reduced to py-3, detail cards use p-4
- Section spacing standardized to space-y-6

### Removed
- comingSoon nav items (AI Assistant, Calendar, Settings) from sidebar
- Email text from user menu
- Generic section labels
```
