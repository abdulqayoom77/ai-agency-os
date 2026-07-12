# 09 — Design Tokens

Every design token currently implemented in AI Agency OS. Extracted directly from `app/globals.css` and `lib/animations.ts`. These are the source of truth.

---

## Color Tokens

### Light Mode (`:root`)

| Token | Value | Tailwind Usage |
|-------|-------|---------------|
| `--background` | `#f8f9fb` | `bg-background` |
| `--foreground` | `#0c0c0d` | `text-foreground` |
| `--card` | `#ffffff` | `bg-card` |
| `--card-foreground` | `#0c0c0d` | `text-card-foreground` |
| `--popover` | `#ffffff` | `bg-popover` |
| `--popover-foreground` | `#0c0c0d` | `text-popover-foreground` |
| `--primary` | `#5046e5` | `bg-primary`, `text-primary` |
| `--primary-foreground` | `#ffffff` | `text-primary-foreground` |
| `--secondary` | `#f1f3f5` | `bg-secondary` |
| `--secondary-foreground` | `#0c0c0d` | `text-secondary-foreground` |
| `--muted` | `#f1f3f5` | `bg-muted` |
| `--muted-foreground` | `#6b7280` | `text-muted-foreground` |
| `--accent` | `#5046e5` | `bg-accent` |
| `--accent-foreground` | `#ffffff` | `text-accent-foreground` |
| `--destructive` | `#e53e3e` | `bg-destructive` |
| `--destructive-foreground` | `#ffffff` | `text-destructive-foreground` |
| `--success` | `#16a34a` | `text-emerald-500` (Tailwind) |
| `--warning` | `#d97706` | `text-amber-500` (Tailwind) |
| `--info` | `#5046e5` | `text-blue-500` (Tailwind) |
| `--border` | `#e5e7eb` | `border-border` |
| `--input` | `#f1f3f5` | `bg-input` |
| `--ring` | `#5046e5` | `ring-ring` |
| `--surface` | `#ffffff` | `bg-surface` |
| `--surface-elevated` | `#ffffff` | `bg-surface-elevated` |
| `--surface-overlay` | `#ffffff` | `bg-surface-overlay` |

### Dark Mode (`.dark`)

| Token | Value | Tailwind Usage |
|-------|-------|---------------|
| `--background` | `#0a0a0b` | `bg-background` |
| `--foreground` | `#ededef` | `text-foreground` |
| `--card` | `#141416` | `bg-card` |
| `--card-foreground` | `#ededef` | `text-card-foreground` |
| `--popover` | `#1a1a1e` | `bg-popover` |
| `--popover-foreground` | `#ededef` | `text-popover-foreground` |
| `--primary` | `#7c6cf0` | `bg-primary`, `text-primary` |
| `--primary-foreground` | `#0a0a0b` | `text-primary-foreground` |
| `--secondary` | `#1e1e22` | `bg-secondary` |
| `--secondary-foreground` | `#ededef` | `text-secondary-foreground` |
| `--muted` | `#1e1e22` | `bg-muted` |
| `--muted-foreground` | `#8b8b93` | `text-muted-foreground` |
| `--accent` | `#7c6cf0` | `bg-accent` |
| `--accent-foreground` | `#0a0a0b` | `text-accent-foreground` |
| `--destructive` | `#f87171` | `bg-destructive` |
| `--destructive-foreground` | `#0a0a0b` | `text-destructive-foreground` |
| `--success` | `#4ade80` | `text-emerald-400` (Tailwind) |
| `--warning` | `#fbbf24` | `text-amber-400` (Tailwind) |
| `--info` | `#7c6cf0` | `text-blue-400` (Tailwind) |
| `--border` | `rgba(255,255,255,0.06)` | `border-border` |
| `--input` | `#1e1e22` | `bg-input` |
| `--ring` | `#7c6cf0` | `ring-ring` |
| `--surface` | `#141416` | `bg-surface` |
| `--surface-elevated` | `#1a1a1e` | `bg-surface-elevated` |
| `--surface-overlay` | `#222226` | `bg-surface-overlay` |

### Sidebar Tokens

| Token | Light | Dark |
|-------|-------|------|
| `--sidebar` | `#ffffff` | `#0e0e10` |
| `--sidebar-foreground` | `#0c0c0d` | `#ededef` |
| `--sidebar-primary` | `#5046e5` | `#7c6cf0` |
| `--sidebar-primary-foreground` | `#ffffff` | `#0a0a0b` |
| `--sidebar-accent` | `#f1f3f5` | `rgba(255,255,255,0.04)` |
| `--sidebar-accent-foreground` | `#5046e5` | `#7c6cf0` |
| `--sidebar-border` | `#e5e7eb` | `rgba(255,255,255,0.06)` |
| `--sidebar-ring` | `#5046e5` | `#7c6cf0` |

### Brand Gradients

| Name | CSS Value | Usage |
|------|----------|-------|
| Brand Primary | `from-[#5046e5] via-[#6366f1] to-[#7c3aed]` | Revenue card, auth brand panel |
| Brand Logo | `from-[#6366f1] to-[#8b5cf6]` | Sidebar logo icon |
| Brand Avatar | `from-violet-500 to-indigo-600` | User profile avatar |
| AI Panel Dark | `from-[#141416] to-[#1a1a1e]` | AI Insights card |

### Status/Accent Colors (Hardcoded Tailwind)

| Color | Tailwind Class | Usage |
|-------|---------------|-------|
| Blue | `text-blue-500`, `bg-blue-500`, `bg-blue-500/10` | Info, in-progress, link |
| Violet | `text-violet-500`, `bg-violet-500/10` | AI features, brand |
| Emerald | `text-emerald-500`, `bg-emerald-500`, `bg-emerald-500/10` | Success, completed, online |
| Amber | `text-amber-500`, `bg-amber-500`, `bg-amber-500/10` | Warning, review, attention |
| Rose | `text-rose-500`, `bg-rose-500`, `bg-rose-500/10` | Destructive, urgent, overdue |
| Zinc | `text-zinc-400`, `bg-zinc-400` | Neutral, planning, low priority |

---

## Radius Tokens

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `--radius` | `8px` | `rounded` | Default |
| `--radius-md` | `10px` | `rounded-md` | Medium elements |
| `--radius-lg` | `14px` | `rounded-lg` | Large elements |
| Hardcoded `6px` | `6px` | `rounded-[6px]` | Buttons, inputs |
| Hardcoded `4px` | `4px` | `rounded-[4px]` | Badges |
| `rounded-lg` | `8px` | `rounded-lg` | Cards, table rows, sidebar items |
| `rounded-xl` | `12px` | `rounded-xl` | Auth inputs, side panel, avatar groups |
| `rounded-2xl` | `16px` | `rounded-2xl` | Auth success icons |
| `rounded-full` | 50% | `rounded-full` | Avatars, dots, badges |

---

## Spacing Tokens

| Value | Tailwind | Usage |
|-------|----------|-------|
| 2px | `gap-0.5`, `p-0.5` | Tight inline gaps |
| 4px | `gap-1`, `p-1` | Compact gaps, avatar stacks |
| 6px | `gap-1.5` | Filter button gaps |
| 8px | `gap-2`, `space-y-2` | Standard inline gaps |
| 10px | `gap-2.5` | Between related elements |
| 12px | `gap-3`, `space-y-3`, `p-3` | Card internal spacing, nav items |
| 16px | `gap-4`, `p-4`, `space-y-4` | Card padding, modal body, form fields |
| 20px | `gap-5`, `space-y-5` | Section gaps within cards |
| 24px | `gap-6`, `p-6`, `space-y-6` | **Primary section spacing**, card padding |
| 32px | `p-8` | Page-level padding |

---

## Typography Tokens

### Font Family

```css
ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
"Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji"
```

No custom font is loaded. System font stack only.

### Font Feature Settings

```css
font-feature-settings: "cv02", "cv03", "cv04", "cv11";
```

### Heading Rules

```css
h1, h2, h3, h4, h5, h6 {
  font-weight: 600;        /* font-semibold */
  text-wrap: pretty;       /* text-pretty */
  letter-spacing: -0.02em; /* tracking-tight */
}
```

### Type Scale

| Scale | Size | Tailwind | Weight | Letter-Spacing |
|-------|------|----------|--------|---------------|
| Display | 48px (3rem) | `text-5xl` | 600 | -0.02em |
| Hero | 40px (2.5rem) | `text-4xl` | 600 | -0.02em |
| Page Title | 24px (1.5rem) | `text-2xl` | 600 | -0.02em |
| Card Title | 18px (1.125rem) | `text-lg` | 600 | -0.02em |
| Section | 20px (1.25rem) | `text-xl` | 600 | -0.02em |
| Body Medium | 14px (0.875rem) | `text-sm` | 500 | normal |
| Body | 14px (0.875rem) | `text-sm` | 400 | normal |
| Label | 12px (0.75rem) | `text-xs` | 500 | normal |
| Caption | 12px (0.75rem) | `text-xs` | 400 | normal |
| Fine Print | 11px | `text-[11px]` | 500 | normal |
| Micro | 10px | `text-[10px]` | 600 | 0.05em |
| Section Label | 10px | `text-[10px]` | 600 | 0.08em |

### Font Mono (Code/Data)

Used via `font-mono` Tailwind class for: revenue values, counts, percentages, task counts, dates in tables.

---

## Elevation / Shadow Tokens

| Level | Tailwind | Usage |
|-------|----------|-------|
| None | `shadow-none` | — |
| Flat | `border-0` (no shadow) | Dashboard cards (rely on bg contrast) |
| Low | `shadow-sm` | Default card state |
| Medium | `shadow-md` | Card hover state |
| High | `shadow-lg` | Modals, dropdowns |
| Hero | `shadow-2xl shadow-primary/25` | Revenue hero card, brand panels |
| Panel | `shadow-2xl` | Client side panel |

---

## Border Tokens

| Context | Light Mode | Dark Mode | Tailwind |
|---------|-----------|-----------|---------|
| Default border | `#e5e7eb` | `rgba(255,255,255,0.06)` | `border-border` |
| Subtle border | `#e5e7eb` | `rgba(255,255,255,0.06)` | `border-border/50` |
| Dashed border | `#e5e7eb` | `rgba(255,255,255,0.06)` | `border-dashed border-border/50` |
| Focus ring | `#5046e5` | `#7c6cf0` | `ring-ring` |

---

## Z-Index Tokens

| Level | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| Below content | — | `z-0` | — |
| Content | — | `z-10` | Relative z-index in sidebar items |
| Sticky nav | — | `z-30` | TopNav (`sticky top-0 z-30`) |
| Side panel | — | `z-40` | Client side panel |
| Modal overlay | — | `z-50` | Modal backdrop and content |

---

## Width Tokens

| Element | Width | Tailwind |
|---------|-------|----------|
| Sidebar expanded | 260px | `animate={{ width: 260 }}` |
| Sidebar collapsed | 68px | `animate={{ width: 68 }}` |
| Content area | `max-w-[1400px]` | `max-w-[1400px]` |
| Client side panel | 400px | `w-[400px]` |
| Modal | 448px | `max-w-md` |
| TopNav search | — | `max-w-md` |
| Filter input | — | `max-w-sm` |
| Table client column | 300px | `w-[300px]` |
| Table action column | 48px | `w-12` |

---

## Height Tokens

| Element | Height | Tailwind |
|---------|--------|----------|
| Sidebar | 100vh | `h-screen` |
| TopNav | 64px | `h-16` |
| Logo area | 64px | `h-16` |
| Default button | 40px | `h-10` |
| Small button | 32px | `h-8` |
| CTA button (page header) | 36px | `h-9` (override on sm) |
| Large button | 48px | `h-12` |
| Icon button | 40px | `h-10 w-10` |
| Small icon button | 32px | `h-8 w-8` |
| Default input | 40px | `h-10` |
| Filter input | 36px | `h-9` |
| Table header cell | 48px | `h-12` |
| Avatar sidebar | 32px | `h-8 w-8` |
| Avatar table | 36px | `h-9 w-9` |
| Avatar panel | 56px | `h-14 w-14` |
| Avatar project card | 40px | `h-10 w-10` |
| Avatar stacked | 24px | `h-6 w-6` |
| Status dot small | 6px | `h-1.5 w-1.5` |
| Status dot medium | 8px | `h-2 w-2` |
| Status dot sidebar | 10px | `h-2.5 w-2.5` |
| Status dot user | 12px | `h-3 w-3` |
| Notification dot | 8px | `h-2 w-2` |
| Progress bar thin | 4px | `h-1` |
| Progress bar default | 6px | `h-1.5` |
| Color accent bar | 4px | `h-1` |

---

## Animation Tokens

### Duration Scale

| Token | Value (ms) | Usage |
|-------|-----------|-------|
| `micro` | 50 | Instant feedback |
| `fast` | 100 | Hover states |
| `base` | 150 | Standard transitions |
| `slow` | 200 | Modals, page transitions |
| `slower` | 300 | Complex animations |
| Page entrance | 500 | Content area fade-in |
| Progress fill | 800 | Progress bar animation |
| Skeleton shimmer | 1500 | Loading skeleton loop |

### Easing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `linear` | `linear` | Skeleton shimmer |
| `in` | `[0.4, 0, 1, 1]` | — (defined, not used) |
| `out` | `[0, 0, 0.2, 1]` | — (defined, not used) |
| `inOut` | `[0.4, 0, 0.2, 1]` | — (defined, not used) |
| `ease` | `ease` | General purpose |
| `easeOut` | `easeOut` | Modal, dropdown |
| `easeInOut` | `easeInOut` | Sidebar collapse |
| Page entrance | `[0.25, 0.1, 0.25, 1]` | `pageItemVariants` |
| Progress fill | `[0.25, 0.1, 0.25, 1]` | Progress bar animation |
| Sidebar spring | `stiffness: 400, damping: 35` | Sidebar collapse/expand |
| Active indicator spring | `stiffness: 400, damping: 30` | Nav active state |

### Stagger Tokens

| Token | Value | Usage |
|-------|-------|-------|
| Page stagger | 60ms | Between page sections |
| Page delay | 50ms | Before first section |
| Table row stagger | 40ms | Between table rows |
| Kanban card stagger | 40ms | Between kanban cards |
| Generic stagger | 50ms | `staggerContainer` |
| Generic delay | 100ms | `staggerContainer` |

---

## Breakpoint Tokens

| Name | Min Width | Tailwind Prefix |
|------|-----------|----------------|
| Mobile | 0px | default |
| Small | 640px | `sm:` |
| Tablet | 768px | `md:` |
| Desktop | 1024px | `lg:` |
| Wide | 1280px | `xl:` |
| Ultra-wide | 1536px | `2xl:` |

---

## Container Width Tokens

| Context | Max Width | Padding |
|---------|-----------|---------|
| Page content | `max-w-[1400px]` | `p-8` (32px) |
| Auth form | `max-w-[380px]` | — |
| Modal | `max-w-md` (448px) | `p-6` |
| Side panel | `w-[400px]` | `p-6` |
| Search trigger | `max-w-md` | `px-4 py-2` |
| Filter input | `max-w-sm` | `pl-9 h-9` |

---

## Grid Tokens

| Context | Grid | Gap | Breakpoint |
|---------|------|-----|-----------|
| Dashboard hero | `grid-cols-1 lg:grid-cols-3` | `gap-5` | 1024px |
| Dashboard metrics | `grid-cols-2 lg:grid-cols-4` | `gap-4` | 1024px |
| Dashboard two-col | `grid-cols-1 lg:grid-cols-5` | `gap-5` | 1024px |
| Projects cards | `grid-cols-1 md:grid-cols-2` | `gap-4` | 768px |
| Tasks kanban | `grid-cols-1 md:grid-cols-2 lg:grid-cols-4` | `gap-5` | 768px / 1024px |
| Auth split | `lg:w-1/2` + `flex-1` | — | 1024px |
| Metric stats grid | `grid-cols-2` | `gap-4` | — |

---

## Opacity Tokens

| Value | Tailwind | Usage |
|-------|----------|-------|
| 0% | `opacity-0` | Hidden until hover (action buttons) |
| 4% | `bg-muted/50` | Subtle background tints |
| 5% | `bg-muted/50` | Input backgrounds |
| 6% | `border-border` dark | Dark mode borders |
| 10% | `bg-primary/10` | Primary tint backgrounds |
| 15% | `bg-primary/15` | Notification badge background |
| 25% | `opacity-25` | Spinner track |
| 30% | `bg-white/30` | Sparkline fill |
| 40% | `text-muted-foreground/40` | Breadcrumb separator |
| 50% | `bg-white/50` | Sparkline stroke |
| 60% | `text-muted-foreground/60` | Sidebar section labels |
| 70% | `opacity-75` | Spinner fill, sparkline labels |
| 80% | `bg-white/80` | Revenue progress bar fill |
| 90% | `hover:bg-primary/90` | Button hover state |
| 100% | `opacity-100` | Fully visible |

---

## Transition Tokens (CSS)

| Pattern | Duration | Property |
|---------|----------|---------|
| `transition-colors duration-100` | 100ms | color, background-color, border-color |
| `transition-all duration-150` | 150ms | all properties |
| `transition-all duration-200` | 200ms | all properties |
| `transition-colors` | 150ms (default) | color properties |
| `transition-opacity duration-150` | 150ms | opacity |
| `transition-transform duration-150` | 150ms | transform |
| `transition-transform duration-200` | 200ms | transform |
| `transition-colors duration-300` | 300ms | color (password strength) |
