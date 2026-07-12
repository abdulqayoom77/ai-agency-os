# 05 — Animations & Motion

The complete motion system for AI Agency OS. Every animation in the prototype is documented here with exact timings, easings, and usage rules.

---

## Motion Philosophy

Motion in AI Agency OS serves three purposes:

1. **Orientation** — Tells users where they are and what changed
2. **Feedback** — Confirms that an action was received
3. **Continuity** — Connects related elements across state changes

Motion is never decorative. Every animation must earn its duration by communicating something.

### Core Principles

- **Fast:** Animations should feel instant. Users should never wait for an animation to complete.
- **Purposeful:** Every animation communicates a state change. No bouncing, no spinning logos, no decorative transitions.
- **Consistent:** The same action always produces the same animation, everywhere.
- **Subtle:** Users should notice the effect, not the animation itself.

---

## Animation Tokens

### Timing Constants

Defined in `lib/animations.ts`:

| Token | Duration | Usage |
|-------|----------|-------|
| `micro` | 50ms | Instant feedback (color change) |
| `fast` | 100ms | Hover states, micro-interactions |
| `base` | 150ms | Standard transitions |
| `slow` | 200ms | Modals, drawers, page transitions |
| `slower` | 300ms | Complex animations |

### Easing Curves

| Name | Value | Usage |
|------|-------|-------|
| `easeOut` | `ease-out` | Fast start, slow end. Default for most UI. |
| `easeInOut` | `ease-in-out` | Symmetric easing. Structural changes. |
| Custom cubic | `[0.25, 0.1, 0.25, 1]` | Page entrance animations. Smooth deceleration. |
| Spring | `stiffness: 400, damping: 35` | Sidebar collapse. Crisp, responsive. |
| Spring (active indicator) | `stiffness: 400, damping: 30` | Sidebar nav active state slide. |

---

## Page Entrance Animation

**Used by:** All page content components (Dashboard, Clients, Projects, Tasks)

**Source:** `lib/animations.ts` — `pageContainerVariants` + `pageItemVariants`

### Container

```typescript
const pageContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
}
```

- **Initial:** Container invisible
- **Stagger:** 60ms between each child
- **Delay:** 50ms before first child
- **Effect:** Children cascade in from top to bottom

### Items

```typescript
const pageItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
}
```

- **Initial:** 12px below, invisible
- **Final:** Original position, fully visible
- **Duration:** 500ms
- **Easing:** `[0.25, 0.1, 0.25, 1]` (smooth deceleration)

### Usage Pattern

```tsx
<motion.div
  className="p-8 max-w-[1400px] space-y-6"
  variants={pageContainerVariants}
  initial="hidden"
  animate="visible"
>
  <motion.div variants={pageItemVariants}>
    {/* First section */}
  </motion.div>
  <motion.div variants={pageItemVariants}>
    {/* Second section */}
  </motion.div>
</motion.div>
```

---

## Sidebar Animation

### Collapse/Expand

```typescript
animate={{ width: isCollapsed ? 68 : 260 }}
transition={{ type: 'spring', stiffness: 400, damping: 35 }}
```

- **Type:** Spring
- **Stiffness:** 400 (snappy)
- **Damping:** 35 (minimal overshoot)
- **Width:** 260px expanded → 68px collapsed

### Active Nav Indicator

```tsx
<motion.div
  layoutId="sidebar-active"
  className="absolute inset-0 rounded-lg bg-muted"
  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
/>
```

- **Type:** `layoutId` animation (Framer Motion)
- **Effect:** Sliding pill that follows the active nav item across route changes
- **Spring:** stiffness 400, damping 30 (slightly bouncier than sidebar)

### Brand/Profile Text Reveal

```tsx
<motion.div
  initial={{ opacity: 0, x: -8 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: -8 }}
  transition={{ duration: 0.15 }}
>
```

- **Duration:** 150ms
- **Direction:** Horizontal slide from left
- **Used for:** Brand name, user name/email (appear/disappear on collapse)

### Active Dot Pop

```tsx
<motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  className="relative z-10 ml-auto h-1.5 w-1.5 rounded-full bg-primary"
/>
```

- **Effect:** Small dot scales from 0 to 1
- **Duration:** Default (not specified — uses Framer Motion default ~300ms)

---

## Modal Animation

**Source:** `components/ui/premium-modal.tsx`

### Backdrop

```typescript
const backdropVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
}
```

### Panel

```typescript
const modalVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.2, ease: 'easeOut' } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.15 } },
}
```

### Summary

| Phase | Duration | Effect |
|-------|----------|--------|
| Open enter | 200ms | Backdrop fades in + panel scales up from 95% |
| Close exit | 150ms | Backdrop fades out + panel scales down to 95% |
| Easing | easeOut | Panel decelerates into position |

---

## Client Side Panel Animation

**Source:** `components/clients/content.tsx`

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: 20 }}
  className="fixed inset-y-0 right-0 w-[400px] ..."
>
```

- **Enter:** Fade in + slide up 20px
- **Exit:** Fade out + slide down 20px
- **Duration:** Default Framer Motion (~300ms)
- **Easing:** Default (ease)

---

## Progress Bar Animation

**Used by:** Revenue goal, project cards, subtask progress

```tsx
<motion.div
  initial={{ width: 0 }}
  animate={{ width: `${percent}%` }}
  transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
  className="h-full rounded-full ..."
/>
```

- **Duration:** 800ms
- **Delay:** 200ms base + 100ms per item (staggered)
- **Easing:** `[0.25, 0.1, 0.25, 1]`
- **Effect:** Bar fills from left to right

---

## Hover Interactions

### Card Hover Elevation

```css
hover:shadow-md transition-all duration-200
```

- Shadow increases from `shadow-sm` to `shadow-md`
- 200ms transition

### Button Press

```tsx
active:scale-[0.98]
```

- Scale down to 98% on press
- Creates tactile "press" feel

### Show on Hover (Action Buttons)

```tsx
opacity-0 group-hover:opacity-100 transition-opacity duration-150
```

- Action buttons (⋯, →) are hidden until parent is hovered
- 150ms fade in

### Nav Item Hover

```css
hover:text-foreground hover:bg-muted/50 transition-all duration-150
```

- Color shifts from muted to foreground
- Background appears at 50% opacity
- 150ms transition

---

## Table Row Animation

**Source:** `components/clients/content.tsx`

```tsx
<motion.tr
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: index * 0.04 }}
>
```

- **Stagger:** 40ms per row
- **Effect:** Rows fade in sequentially
- **Duration:** Default (~300ms per row)

---

## Kanban Card Animation

**Source:** `components/tasks/content.tsx`

```tsx
<motion.div
  initial={{ opacity: 0, scale: 0.97 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: index * 0.04 }}
>
```

- **Stagger:** 40ms per card
- **Effect:** Cards fade in + scale up from 97%
- **Subtle scale:** Creates depth effect

---

## Search/Filter Animation

### TopNav Search Trigger

```css
hover:bg-muted hover:border-border transition-all duration-200
```

- Background and border change on hover
- 200ms transition

---

## Skeleton Animation (Defined, Not Used)

**Source:** `lib/animations.ts`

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

- **Type:** Shimmer effect (background position animation)
- **Duration:** 1.5s per cycle
- **Loop:** Infinite
- **Status:** Defined but not yet used in any component

---

## When Motion Should NOT Be Used

1. **Page load:** The initial page render should be instant. Stagger animations start after mount.
2. **Data updates:** When data refreshes (polling, WebSocket), do not re-animate entries.
3. **Scroll:** Never animate scroll position. Use native scroll.
4. **Frequent toggles:** Buttons that toggle rapidly (like favorite/unfavorite) should not animate.
5. **Error states:** Errors should appear instantly, not slide or fade in.
6. **Critical alerts:** Must be noticed immediately — no entrance animation delay.

---

## Accessibility Considerations

### Current State

- **No `prefers-reduced-motion` support.** All animations run at full speed regardless of user preference.
- This is a known gap that must be addressed before production.

### Required for Production

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Rules

1. All `motion.div` components should check `prefers-reduced-motion`.
2. Stagger delays should be removed when reduced motion is preferred.
3. Spring animations should be replaced with instant transitions.
4. Progress bar animations should show final state immediately.

---

## Animation Inventory

| Animation | Duration | Easing | Source File |
|-----------|----------|--------|-------------|
| Page entrance (container) | stagger 60ms, delay 50ms | — | `lib/animations.ts` |
| Page entrance (items) | 500ms | `[0.25,0.1,0.25,1]` | `lib/animations.ts` |
| Sidebar collapse | spring 400/35 | spring | `sidebar.tsx` |
| Sidebar active indicator | spring 400/30 | spring | `sidebar.tsx` |
| Sidebar text reveal | 150ms | ease | `sidebar.tsx` |
| Modal backdrop | 200ms enter, 150ms exit | — | `premium-modal.tsx` |
| Modal panel | 200ms enter, 150ms exit | easeOut | `premium-modal.tsx` |
| Side panel | ~300ms | default | `clients/content.tsx` |
| Progress bar fill | 800ms | `[0.25,0.1,0.25,1]` | `dashboard/content.tsx` |
| Table row stagger | 40ms delay per row | default | `clients/content.tsx` |
| Kanban card stagger | 40ms delay per card | default | `tasks/content.tsx` |
| Card hover shadow | 200ms | default | CSS transition |
| Button press scale | instant | default | CSS active |
| Show on hover | 150ms | default | CSS transition |
| Nav item hover | 150ms | default | CSS transition |
