# 08 — Interaction Patterns

Version: 1.0
Last Updated: 2026-07-12
Status: Active

---

Every animation, transition, and micro-interaction in AI Agency OS. This document defines the exact timing, easing, and behavior for all interactive elements.

---

## Animation Principles

1. **Purpose over decoration.** Every animation communicates a state change.
2. **Consistent timing.** The same type of interaction always uses the same duration.
3. **Subtle movement.** Users should feel the motion, not see it.
4. **No blocking.** Animations never prevent user interaction.

## Duration Scale

| Token | Value | Usage |
|-------|-------|-------|
| instant | 0ms | State changes that should feel immediate |
| micro | 100ms | Focus rings, opacity changes |
| fast | 150ms | Hover states, color transitions |
| normal | 200ms | Panel opens, card reveals |
| moderate | 300ms | Page transitions, complex animations |
| slow | 500ms | Hero animations, page entrance |

### Rules

- **Hover states** use fast (150ms). Users expect instant feedback.
- **Focus rings** use micro (100ms). They must appear immediately.
- **Panel/sheet opens** use normal (200ms). Fast enough to feel responsive.
- **Page transitions** use moderate (300ms). Gives the eye time to follow.
- **Never exceed 500ms** for any UI animation. If it takes longer, it's too slow.

## Easing Curves

| Token | Value | Usage |
|-------|-------|-------|
| easeOut | [0.16, 1, 0.3, 1] | Default for most animations (entering) |
| easeIn | [0.7, 0, 0.84, 0] | Exiting elements |
| easeInOut | [0.65, 0, 0.35, 1] | Complex transitions |
| spring | [0.32, 0.72, 0, 1] | Sidebar collapse, snappy interactions |

### Rules

- **Entering elements** use easeOut. They decelerate into place.
- **Exiting elements** use easeIn. They accelerate out.
- **Sidebar collapse** uses spring. It feels crisp and responsive.
- **Never use linear** for UI animations. Linear feels robotic.

## Stagger Patterns

| Token | Value | Usage |
|-------|-------|-------|
| fast | 20ms | List items with many elements |
| normal | 40ms | Dashboard cards, standard lists |
| slow | 80ms | Page entrance sequences |

### Rules

- **Stagger delay** applies to children entering after a parent container.
- **Maximum stagger** should not exceed 300ms total (e.g., 8 items x 40ms = 320ms).
- **First item** should have 0ms delay. Stagger starts from the second item.

## Micro-Interactions

### Hover States

#### Cards

`	sx
// Default card
className="ring-1 ring-foreground/10 transition-all duration-150 ease-out hover:shadow-md hover:ring-foreground/20"

// Interactive card (clickable)
className="ring-1 ring-foreground/10 transition-all duration-150 ease-out hover:shadow-md hover:ring-foreground/20 cursor-pointer"
`

- **Duration:** 150ms (fast)
- **Properties:** shadow + ring opacity
- **Never:** Change background color on card hover

#### Buttons

`	sx
// Default variant
className="transition-colors duration-150"

// Ghost variant
className="transition-colors duration-150 hover:bg-muted hover:text-foreground"
`

- **Duration:** 150ms (fast)
- **Properties:** background-color, text-color
- **Active state:** active:translate-y-px (1px press down)

#### Nav Items (Sidebar)

`	sx
className="transition-colors duration-150 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
`

- **Duration:** 150ms (fast)
- **Properties:** background-color, text-color
- **Active indicator:** Animated pill with spring easing

### Focus States

#### Focus Rings

`	sx
className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
`

- **Duration:** 100ms (micro)
- **Properties:** ring opacity
- **Must appear instantly** — no delay, no animation

#### Focus Within

`	sx
className="focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2"
`

- Used for form field groups
- Applies to the container, not individual inputs

### Active/Pressed States

#### Buttons

`	sx
className="active:translate-y-px"
`

- **Duration:** instant (0ms)
- **Properties:** transform translateY(1px)
- **Creates tactile feedback** without animation

#### Nav Items

`	sx
// Active state uses a different background
className="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
`

- **No animation** for the active state itself
- **Animated indicator** appears/disappears with spring easing

## Page Transitions

### Container Variants

`	sx
const pageContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,    // normal stagger
      delayChildren: 0.05,      // small initial delay
    },
  },
}
`

### Item Variants

`	sx
const pageItemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,            // moderate duration
      ease: [0.16, 1, 0.3, 1], // easeOut
    },
  },
}
`

### Rules

- **Page entrance** uses stagger + fade-up pattern.
- **Items enter** from bottom to top (y: 8 -> 0).
- **No horizontal movement** for page content.
- **No scale animations** for page content (only for modals/overlays).

## Overlay Animations

### Modal/Dialog

`	sx
// Backdrop
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
transition={{ duration: 0.2 }}

// Panel
initial={{ opacity: 0, scale: 0.95, y: 8 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
exit={{ opacity: 0, scale: 0.95, y: 8 }}
transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
`

### Sheet/Drawer

`	sx
// Backdrop
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
transition={{ duration: 0.2 }}

// Panel
initial={{ x: '100%' }}
animate={{ x: 0 }}
exit={{ x: '100%' }}
transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }} // spring
`

### Dropdown/Popover

`	sx
initial={{ opacity: 0, scale: 0.95, y: -4 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
exit={{ opacity: 0, scale: 0.95, y: -4 }}
transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
`

## Sidebar Animations

### Collapse/Expand

`	sx
// Width transition
transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }} // spring

// Content fade
transition={{ duration: 0.15 }}
`

### Active Indicator

`	sx
// Animated pill behind active nav item
<motion.div
  layoutId="sidebar-active"
  transition={{ type: "spring", stiffness: 400, damping: 35 }}
/>
`

- **Uses Framer Motion layoutId** for smooth cross-page transitions.
- **Spring physics** for natural movement.
- **No manual keyframes** — the layout system handles positioning.

## Loading States

### Skeleton Shimmer

`	sx
const skeletonVariants = {
  animate: {
    backgroundPosition: ['0% 0%', '100% 0%'],
    transition: {
      duration: 1.5,
      ease: 'linear',
      repeat: Infinity,
    }
  }
}
`

### Button Spinner

`	sx
className="animate-spin"
`

- **Duration:** 1s (continuous rotation)
- **Easing:** linear
- **Always paired with** disabled state on the button

## Reduced Motion

### Current State

- No reduced-motion media query implemented.
- All animations run at full speed.

### Future Implementation

When accessibility requires it:

`css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`

### Rules

- **Respect user preference** — if they want reduced motion, honor it.
- **Essential animations** (like focus rings) should still work.
- **Page transitions** can be instant.
- **Hover effects** can be instant.

## Performance

### Rules

- **Never animate** layout properties (width, height, top, left).
- **Use transform** for movement (translateX, translateY, scale).
- **Use opacity** for fading.
- **GPU-accelerated** properties: transform, opacity, filter.
- **Will-change** should be applied sparingly and removed after animation.

### Measurement

- **60fps** minimum for all animations.
- **No jank** during page transitions.
- **No layout shift** during animations.
