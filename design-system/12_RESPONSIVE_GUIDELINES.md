# 12 — Responsive Guidelines

Responsive behavior for every breakpoint, component, and layout pattern in AI Agency OS.

---

## Breakpoint System

| Name | Min Width | Tailwind | Target Devices |
|------|-----------|----------|---------------|
| Mobile | 0px | (default) | Phones |
| Small | 640px | `sm:` | Large phones |
| Tablet | 768px | `md:` | Tablets, small laptops |
| Desktop | 1024px | `lg:` | Laptops, desktops |
| Wide | 1280px | `xl:` | Large monitors |
| Ultra-wide | 1536px | `2xl:` | Ultra-wide displays |

### Approach

**Mobile-first.** All styles are written for mobile and expanded with `md:`, `lg:` prefixes.

---

## App Shell Layout

### Desktop (≥ 1024px)

```
┌──────────┬────────────────────────────────────┐
│ Sidebar  │ TopNav (h-16, sticky)              │
│ 260px    ├────────────────────────────────────┤
│          │ Content (max-w-[1400px], p-8)       │
│          │                                    │
└──────────┴────────────────────────────────────┘
```

### Tablet (768px - 1023px)

```
┌──────────┬────────────────────────────────────┐
│ Sidebar  │ TopNav                             │
│ 260px    ├────────────────────────────────────┤
│          │ Content (max-w-[1400px], p-8)       │
│          │ Grids collapse to 2 columns         │
└──────────┴────────────────────────────────────┘
```

### Mobile (< 768px)

```
┌────────────────────────────────────┐
│ TopNav                             │
├────────────────────────────────────┤
│ Content (p-4 or p-6)               │
│ Single column                      │
│ Tables scroll horizontally         │
└────────────────────────────────────┘
```

**Sidebar:** Does not auto-hide on mobile. User must manually collapse it via the toggle button. If not collapsed, it overlays content on mobile.

---

## Sidebar Behavior

| Breakpoint | Width | Behavior |
|-----------|-------|----------|
| Desktop (≥ 1024px) | 260px expanded / 68px collapsed | Pushes content right |
| Tablet (768px - 1023px) | 260px expanded / 68px collapsed | Pushes content right |
| Mobile (< 768px) | 260px expanded / 68px collapsed | Overlays content (needs z-index fix for production) |

### Collapse Toggle

- Always visible as a `ChevronLeft` icon in the sidebar header
- On desktop: visible on sidebar hover (`group-hover:opacity-100`)
- On mobile: always visible (no hover)
- Animation: Spring `stiffness: 400, damping: 35`

---

## TopNav Behavior

| Breakpoint | Behavior |
|-----------|----------|
| Desktop | Full breadcrumb + centered search + action buttons |
| Tablet | Full breadcrumb + search + action buttons |
| Mobile | Breadcrumb may truncate, search hidden or compressed, "New" button text hidden (icon only) |

### Search Trigger

- `max-w-md` on desktop — centered in available space
- On mobile: May be hidden or converted to icon-only button (not yet implemented)

### "New" Button

```tsx
<span className="hidden sm:inline">New</span>
```

Text label hides on mobile, showing only the `Plus` icon.

---

## Page Content Behavior

### Container

All pages use: `p-8 max-w-[1400px] space-y-6`

| Breakpoint | Padding | Max Width |
|-----------|---------|-----------|
| Desktop | `p-8` (32px) | `max-w-[1400px]` |
| Tablet | `p-8` (32px) | `max-w-[1400px]` |
| Mobile | `p-4` or `p-6` (recommended) | 100% |

**Note:** The prototype uses `p-8` at all sizes. For production, mobile padding should be reduced to `p-4` or `p-6`.

---

## Dashboard Responsive

### Hero Row

| Breakpoint | Grid |
|-----------|------|
| Mobile | `grid-cols-1` (stack vertically) |
| Desktop (≥ 1024px) | `grid-cols-3` (revenue spans 2, greeting spans 1) |

### Metrics Row

| Breakpoint | Grid |
|-----------|------|
| Mobile | `grid-cols-2` (2×2 grid) |
| Desktop (≥ 1024px) | `grid-cols-4` (single row) |

### Two-Column Layout

| Breakpoint | Grid |
|-----------|------|
| Mobile | `grid-cols-1` (stack) |
| Desktop (≥ 1024px) | `grid-cols-5` (3:2 split — left=3, right=2) |

---

## Clients Responsive

### Table

| Breakpoint | Behavior |
|-----------|----------|
| Desktop | Full table, all columns visible |
| Tablet | Full table, may need horizontal scroll |
| Mobile | Horizontal scroll (`overflow-x-auto` on wrapper) |

### Side Panel

| Breakpoint | Behavior |
|-----------|----------|
| Desktop | `w-[400px]` fixed right, pushes nothing (overlay) |
| Mobile | Full width overlay (`w-full`) |

---

## Projects Responsive

### Active Project Cards

| Breakpoint | Grid |
|-----------|------|
| Mobile | `grid-cols-1` (stack) |
| Tablet (≥ 768px) | `grid-cols-2` (side by side) |

### Other Projects List

No grid — single column list at all sizes. Each row is a full-width flex container.

---

## Tasks (Kanban) Responsive

| Breakpoint | Grid |
|-----------|------|
| Mobile | `grid-cols-1` (columns stack vertically) |
| Tablet (≥ 768px) | `grid-cols-2` (2 columns visible) |
| Desktop (≥ 1024px) | `grid-cols-4` (all 4 columns) |

### Kanban Card

Cards are fixed-width within their column. On mobile, columns become full-width rows.

### Empty Column

Empty columns maintain `min-h-[200px]` at all sizes to provide a drop target.

---

## Auth Pages Responsive

| Breakpoint | Layout |
|-----------|--------|
| Desktop (≥ 1024px) | Split: 50% brand panel + 50% form |
| Mobile (< 1024px) | Full-width form, brand panel hidden, mobile logo shown |

### Brand Panel

```tsx
<div className="hidden lg:flex lg:w-1/2 ...">
```

- Hidden below 1024px
- Mobile logo shown instead: `className="lg:hidden"`

---

## Cards Responsive

| Breakpoint | Behavior |
|-----------|----------|
| Mobile | Full width, single column |
| Tablet | 2-column grid where applicable |
| Desktop | 3-4 column grid where applicable |

Card internal padding does not change across breakpoints (`p-5` or `p-6`).

---

## Tables Responsive

| Breakpoint | Behavior |
|-----------|----------|
| Desktop | Full width, all columns visible |
| Tablet | Full width, may need horizontal scroll for many columns |
| Mobile | Horizontal scroll via `overflow-x-auto` |

### Table Column Widths

Fixed widths are used sparingly:
- Client column: `w-[300px]`
- Action column: `w-12`

All other columns auto-size based on content.

---

## Typography Scaling

### Current Approach

**No typography scaling.** All text sizes are fixed across breakpoints. This is intentional for a desktop-first SaaS product.

| Element | Size | All Breakpoints |
|---------|------|----------------|
| Page title | `text-2xl` (24px) | Same |
| Body text | `text-sm` (14px) | Same |
| Labels | `text-xs` (12px) | Same |
| Metadata | `text-[11px]` | Same |
| Micro | `text-[10px]` | Same |

### Future Consideration

For mobile (< 640px), consider:
- Page title: `text-xl` (20px) instead of `text-2xl`
- Body text: `text-sm` (14px) — keep same (already compact)
- Reduce horizontal padding: `p-4` instead of `p-8`

---

## Spacing Adjustments

### Current Approach

No spacing adjustments across breakpoints. All pages use `space-y-6` and `gap-5` at all sizes.

### Recommended for Production

| Token | Desktop | Mobile |
|-------|---------|--------|
| Page padding | `p-8` (32px) | `p-4` (16px) |
| Section spacing | `space-y-6` (24px) | `space-y-4` (16px) |
| Grid gap | `gap-5` (20px) | `gap-4` (16px) |
| Card padding | `p-6` (24px) | `p-4` (16px) |

---

## Touch Interactions

### Current Implementation

- **Hover effects** are mouse-only (no touch equivalent). On touch devices, hover states trigger on tap and persist.
- **`hover:` classes** in Tailwind are CSS-based and will "sticky" on touch devices.
- **No swipe gestures** implemented.
- **No pinch-to-zoom** restrictions (viewport meta allows zoom).

### Recommendations for Production

1. Add `@media (hover: hover)` queries to prevent sticky hover on touch.
2. Implement swipe-to-delete on list items.
3. Increase touch targets to 44×44px (WCAG AAA) for mobile.
4. Consider bottom sheet patterns instead of side panels on mobile.

---

## Ultra-Wide Behavior

| Width | Behavior |
|-------|----------|
| 1280px - 1535px | Content fills available width up to `max-w-[1400px]` |
| ≥ 1536px | Content remains at `max-w-[1400px]`, centered in available space |

The `max-w-[1400px]` constraint prevents content from becoming uncomfortably wide on ultra-wide displays. Content is naturally left-aligned (not centered) within the layout.

---

## Production Recommendations

| Area | Current | Recommended |
|------|---------|------------|
| Mobile padding | `p-8` everywhere | `p-4` on mobile, `p-8` on desktop |
| Sidebar overlay | Not implemented | Add backdrop + overlay on mobile |
| Skip to content link | Not implemented | Add to root layout |
| Responsive tables | Horizontal scroll | Consider card view on mobile |
| Touch targets | 32px minimum | 44px minimum on mobile |
| Hover states | CSS hover (sticky on touch) | `@media (hover: hover)` queries |
| Typography scaling | Fixed | Consider `text-xl` for mobile page titles |
| Grid responsive | Breakpoint-based | Works well, no changes needed |
