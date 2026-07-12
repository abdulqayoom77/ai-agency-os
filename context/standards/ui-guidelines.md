# AI Agency OS UI Guidelines

Version: 2.0
Last Updated: 2026-07-12
Status: Active

---

# Purpose

These guidelines define the visual language of AI Agency OS.

Every new UI should feel like it belongs to the same application.

Never create inconsistent interfaces.

---

# Design Philosophy

Our UI should be:

- Clean
- Minimal
- Modern
- Professional
- Fast
- Accessible

Inspiration:

- Linear
- Notion
- Vercel
- GitHub
- Cursor
- Slack

---

# Color System

All colors use CSS variables or Tailwind semantic classes. Never hardcode hex values.

| Role | Token | Light | Dark | Tailwind |
|------|-------|-------|------|----------|
| Primary | `--primary` | `#5046e5` | `#7c6cf0` | `bg-primary`, `text-primary` |
| Primary Foreground | `--primary-foreground` | `#ffffff` | `#0a0a0b` | `text-primary-foreground` |
| Secondary | `--secondary` | `#f1f3f5` | `#1e1e22` | `bg-secondary` |
| Muted | `--muted` | `#f1f3f5` | `#1e1e22` | `bg-muted` |
| Muted Foreground | `--muted-foreground` | `#6b7280` | `#8b8b93` | `text-muted-foreground` |
| Destructive | `--destructive` | `#e53e3e` | `#f87171` | `bg-destructive` |
| Success | — | — | — | `text-emerald-500` (light), `text-emerald-400` (dark) |
| Warning | — | — | — | `text-amber-500` (light), `text-amber-400` (dark) |
| Info | — | — | — | `text-blue-500` (light), `text-blue-400` (dark) |

### Status / Accent Colors (Hardcoded Tailwind)

| Color | Tailwind Class | Usage |
|-------|---------------|-------|
| Blue | `text-blue-500`, `bg-blue-500`, `bg-blue-500/10` | Info, in-progress, link |
| Violet | `text-violet-500`, `bg-violet-500/10` | AI features, brand |
| Emerald | `text-emerald-500`, `bg-emerald-500`, `bg-emerald-500/10` | Success, completed, online |
| Amber | `text-amber-500`, `bg-amber-500`, `bg-amber-500/10` | Warning, review, attention |
| Rose | `text-rose-500`, `bg-rose-500`, `bg-rose-500/10` | Destructive, urgent, overdue |
| Zinc | `text-zinc-400`, `bg-zinc-400` | Neutral, planning, low priority |

### Brand Gradients

| Name | Tailwind | Usage |
|------|----------|-------|
| Brand Primary | `from-[#5046e5] via-[#6366f1] to-[#7c3aed]` | Revenue card, auth brand panel |
| Brand Logo | `from-[#6366f1] to-[#8b5cf6]` | Sidebar logo icon |
| Brand Avatar | `from-violet-500 to-indigo-600` | User profile avatar |
| AI Panel Dark | `from-[#141416] to-[#1a1a1e]` | AI Insights card |

---

# Border Radius

| Element | Radius | Tailwind |
|---------|--------|----------|
| Default | 8px | `rounded` |
| Medium elements | 10px | `rounded-md` |
| Large elements | 14px | `rounded-lg` |
| Buttons, inputs | 6px | `rounded-[6px]` |
| Badges | 4px | `rounded-[4px]` |
| Cards, table rows | 8px | `rounded-lg` |
| Auth inputs, side panel | 12px | `rounded-xl` |
| Avatars, dots | 50% | `rounded-full` |

---

# Shadows

| Level | Tailwind | Usage |
|-------|----------|-------|
| Flat | `border-0` | Dashboard cards (rely on bg contrast) |
| Low | `shadow-sm` | Default card state |
| Medium | `shadow-md` | Card hover state |
| High | `shadow-lg` | Modals, dropdowns |
| Hero | `shadow-2xl shadow-primary/25` | Revenue hero card, brand panels |
| Panel | `shadow-2xl` | Client side panel |

Prefer subtle shadows. Avoid heavy elevation.

---

# Spacing

Use Tailwind spacing scale. Follow the spacing tokens from `design/09_DESIGN_TOKENS.md`.

Preferred spacing:

```
0.5 (2px)   — Tight inline gaps
1 (4px)     — Compact gaps, avatar stacks
1.5 (6px)   — Filter button gaps
2 (8px)     — Standard inline gaps
2.5 (10px)  — Between related elements
3 (12px)    — Card internal spacing, nav items
4 (16px)    — Card padding, modal body, form fields
5 (20px)    — Section gaps within cards
6 (24px)    — Primary section spacing, card padding
8 (32px)    — Page-level padding
```

Avoid arbitrary values.

---

# Typography

Use clear hierarchy. System font stack only (no custom fonts).

| Level | Size | Tailwind | Weight |
|-------|------|----------|--------|
| Display | 48px | `text-5xl` | 600 |
| Hero | 40px | `text-4xl` | 600 |
| Page Title | 24px | `text-2xl` | 600 |
| Section Title | 20px | `text-xl` | 600 |
| Card Title | 18px | `text-lg` | 600 |
| Body Medium | 14px | `text-sm` | 500 |
| Body | 14px | `text-sm` | 400 |
| Label | 12px | `text-xs` | 500 |
| Caption | 12px | `text-xs` | 400 |

Headings: `font-semibold`, `tracking-tight`, `text-pretty`.

---

# Icons

Always use:

lucide-react

Never mix icon libraries.

---

# Buttons

| Variant | Use Case |
|---------|----------|
| Primary | Main actions |
| Secondary | Alternative actions |
| Destructive | Delete actions |
| Ghost | Toolbar actions |
| Icon Button | Compact actions only |

---

# Forms

Always use shadcn Form components.

Every form should include:

- Labels
- Placeholder
- Validation (Zod)
- Error message
- Success feedback

---

# Tables

Use for structured data.

Every table should support:

- Search
- Sorting
- Empty state
- Loading state

Pagination when needed.

---

# Cards

Cards should include:

- Title
- Description
- Actions
- Status

Maintain consistent padding (`p-6`).

---

# Modals

Use for:

- Create
- Edit
- Confirm

Never overload modals.

---

# Drawers

Use drawers for:

- Viewing details
- Quick editing
- Preview

Avoid full page navigation when a drawer provides a better UX.

---

# Navigation

Sidebar:

Primary navigation only.

Top Bar:

Contextual actions.

Breadcrumbs:

For deep pages.

---

# Empty States

Every page should provide:

- Illustration or icon
- Helpful message
- Call-to-action

---

# Loading States

Always provide:

- Skeletons (preferred)
- Spinner only when necessary

Avoid blank pages.

---

# Error States

Display:

- Friendly message
- Retry button

Never expose technical details.

---

# Toasts

Show toast notifications for:

- Create
- Update
- Delete
- Success
- Failure

Avoid excessive notifications.

---

# Search

Search should be:

- Fast
- Debounced
- Keyboard friendly

Support Cmd/Ctrl + K where appropriate.

---

# Responsive Design

Desktop first.

Support:

- Mobile
- Tablet
- Desktop

No horizontal scrolling.

---

# Accessibility

Every UI must support:

- Keyboard navigation
- Focus indicators
- ARIA labels
- Screen readers

---

# Dark Mode

Dark mode must be fully supported.

Never hardcode colors.

Use semantic Tailwind classes.

---

# Animations

Keep animations subtle.

Use animation tokens from `lib/animations.ts`.

Duration scale: micro (50ms) → fast (100ms) → base (150ms) → slow (200ms) → slower (300ms).

Avoid excessive motion.

---

# Premium Components

The project uses premium-* components in `components/ui/` for enhanced UI primitives.

Before creating any new component:

1. Check `components/ui/premium-*.tsx` for existing premium components.
2. Check `components/ui/` for shadcn/ui primitives.
3. Reuse before creating.

Premium components extend shadcn/ui with project-specific styling and behavior.

---

# Consistency

Every new feature should reuse:

- Existing premium-* components
- Existing shadcn/ui components
- Existing cards
- Existing forms
- Existing dialogs
- Existing tables
- Existing drawers

Never redesign an existing pattern.

---

# AI Instructions

Before creating UI:

1. Search for an existing component (including premium-*).
2. Load the relevant `design/` documents based on the feature type.
3. Reuse layouts whenever possible.
4. Maintain consistent spacing.
5. Follow the established design language and tokens.
6. Prefer drawers over separate pages for quick interactions.
7. Keep interfaces clean and uncluttered.
8. Optimize for speed and usability.
9. Use CSS variables and Tailwind classes (never hardcoded colors).

---

# Definition of Good UI

Good UI is:

- Consistent
- Fast
- Accessible
- Responsive
- Minimal
- Predictable
- Professional
