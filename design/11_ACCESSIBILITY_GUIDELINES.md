# 11 — Accessibility Guidelines

Accessibility standards for AI Agency OS. Based on WCAG 2.1 AA. These are minimum requirements — not aspirations.

---

## Current Implementation Status

| Category | Status | Notes |
|----------|--------|-------|
| Keyboard navigation | Partial | Tab works, but no skip-to-content link |
| Screen reader support | Partial | Semantic HTML used, but ARIA labels missing on some elements |
| Focus indicators | Complete | `focus-visible:ring-2` on all interactive elements |
| Color contrast | Complete | WCAG AA for all text |
| Reduced motion | Not implemented | No `prefers-reduced-motion` support |
| Touch targets | Complete | Minimum 32px on all interactive elements |
| Form labels | Complete | All inputs have associated labels |
| Error handling | Partial | Visual errors present, no ARIA live regions |

---

## Keyboard Navigation

### Tab Order

The tab order follows visual layout:

```
1. Sidebar nav items (top to bottom)
2. Sidebar bottom items (Notifications, Settings)
3. Sidebar user profile
4. TopNav search trigger
5. TopNav action buttons (New, Notifications, Theme toggle)
6. Page content (left to right, top to bottom)
7. Modal content (when open — focus trapped)
```

### Key Bindings

| Key | Action | Context |
|-----|--------|---------|
| `Tab` | Move to next interactive element | Global |
| `Shift+Tab` | Move to previous interactive element | Global |
| `Enter` | Activate button/link | Global |
| `Space` | Activate button | Global |
| `Escape` | Close modal/dropdown | Modal, dropdown |
| `⌘K` / `Ctrl+K` | Open search (planned) | Global |

### Focus Indicators

All interactive elements use:

```css
focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
```

- **Ring color:** `--ring` (`#5046e5` light, `#7c6cf0` dark)
- **Ring width:** 2px
- **Ring offset:** 2px (creates space between element and ring)
- **Trigger:** Only visible on keyboard focus (`focus-visible`), not on mouse click

### Modal Focus Trapping

When a modal is open:
1. Focus moves to the first interactive element in the modal
2. `Tab` cycles through modal elements only
3. `Escape` closes the modal and returns focus to the trigger element
4. Background content is not focusable (via `tabindex` or overlay)

**Implementation:** `premium-modal.tsx` listens for `keydown` Escape event.

---

## Screen Readers

### Semantic HTML

| Element | Usage | Location |
|---------|-------|----------|
| `<nav>` | Sidebar navigation | `sidebar.tsx` (should wrap nav) |
| `<main>` | Primary content area | `app-layout.tsx` |
| `<aside>` | Sidebar | `sidebar.tsx` |
| `<header>` | Top navigation | `top-nav.tsx` |
| `<button>` | All interactive buttons | Everywhere |
| `<a>` / `<Link>` | All navigation links | Sidebar, auth pages |
| `<table>` | Data tables | `premium-table.tsx` |
| `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` | Table structure | `premium-table.tsx` |
| `<form>` | Form containers | Auth pages |
| `<label>` | Form field labels | Auth pages, modal forms |
| `<input>` | Form inputs | Everywhere |
| `<h1>` - `<h6>` | Headings | Page titles, section headers |

### ARIA Labels

| Element | ARIA | Status |
|---------|------|--------|
| Icon-only buttons | `aria-label` | **Missing** — needs implementation |
| Modal close button | `sr-only` text "Close" | Complete |
| Search input | Implicit from `<input>` | Complete |
| Theme toggle | `title="Toggle dark mode"` | Complete (not ideal — should be `aria-label`) |
| Notification bell | No ARIA | **Missing** |

### Screen Reader Text Pattern

```tsx
<span className="sr-only">Close</span>
```

Used in: Modal close button (`premium-modal.tsx`).

### What's Missing

- No `aria-label` on icon-only buttons (notification bell, theme toggle, action menus)
- No `aria-live` regions for dynamic content (toast notifications, loading states)
- No `aria-expanded` on collapsible sections
- No `aria-current="page"` on active sidebar nav item
- No `role="dialog"` on modals (relies on `<dialog>` or z-index overlay)

---

## Focus Order

### Rules

1. **Logical order.** Focus follows the visual reading order (left-to-right, top-to-bottom).
2. **No positive tabindex.** Never use `tabindex="1"` or higher. Use `tabindex="0"` for custom focusable elements.
3. **Focus restoration.** When a modal closes, focus returns to the element that opened it.
4. **Focus visible.** Focus ring must always be visible on keyboard focus.

### Skip Links

**Not implemented.** A "Skip to main content" link should be added to the root layout:

```tsx
<a href="#main-content" className="sr-only focus:not-sr-only focus:absolute ...">
  Skip to main content
</a>

<main id="main-content" ...>
```

---

## Color Contrast

### Requirements (WCAG AA)

| Text Type | Minimum Ratio | Implementation |
|-----------|--------------|----------------|
| Normal text (< 18px) | 4.5:1 | All body text, labels, metadata |
| Large text (≥ 18px bold or ≥ 24px) | 3:1 | Page titles, headings |
| UI components | 3:1 | Borders, icons, focus rings |

### Verified Contrasts

| Pair | Light Mode | Ratio | Dark Mode | Ratio |
|------|-----------|-------|-----------|-------|
| `#0c0c0d` on `#f8f9fb` | Foreground on Background | ~17:1 | — | — |
| `#0c0c0d` on `#ffffff` | Foreground on Card | ~19:1 | — | — |
| `#6b7280` on `#ffffff` | Muted on Card | ~5.5:1 | — | — |
| `#5046e5` on `#ffffff` | Primary on Card | ~5.8:1 | — | — |
| `#ededef` on `#0a0a0b` | — | — | Foreground on Background | ~17:1 |
| `#8b8b93` on `#141416` | — | — | Muted on Card | ~5.5:1 |
| `#7c6cf0` on `#0a0a0b` | — | — | Primary on Background | ~8:1 |

### Color as Information

**Rule:** Color is never the only way to convey information.

| Information | Color | Text/Icon Backup |
|------------|-------|-----------------|
| Active status | `bg-emerald-500` dot | "Active" badge text |
| Inactive status | `bg-secondary` badge | "Inactive" badge text |
| Urgent priority | `text-rose-500` | "Urgent" text label |
| Success | `text-emerald-500` | Check icon |
| Error | `text-rose-500` | Error message text |

---

## Reduced Motion

### Current Status

**Not implemented.** All animations run at full speed regardless of user preference.

### Required Implementation

Add to `globals.css`:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Framer Motion Integration

```tsx
import { useReducedMotion } from 'framer-motion'

function MyComponent() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5 }}
    >
      ...
    </motion.div>
  )
}
```

---

## Target Sizes

### Requirements

| WCAG Level | Minimum Size | Our Implementation |
|-----------|-------------|-------------------|
| AA | 24×24px | 32×32px minimum |
| AAA | 44×44px | Not yet achieved everywhere |

### Current Sizes

| Element | Size | Meets AA | Meets AAA |
|---------|------|----------|-----------|
| Button (default) | 40×40px | Yes | Yes |
| Button (sm) | 32×auto | Yes | No |
| Icon button | 40×40px | Yes | Yes |
| Icon button (sm) | 32×32px | Yes | No |
| Sidebar nav item | auto×36px | Yes | No |
| Table row | auto×48px | Yes | Yes |
| Modal close | 32×32px | Yes | No |
| Checkbox | 16×16px | No | No |
| Filter tab | auto×30px | Partial | No |
| Status dot | 8×8px | No (decorative) | No (decorative) |

### Rules

1. **Primary actions:** 40×40px minimum.
2. **Secondary actions:** 32×32px minimum.
3. **Decorative elements** (dots, indicators): Exempt from size requirements.
4. **Touch devices:** Add padding to increase tap target beyond visual size.

---

## Forms

### Requirements

1. **Every input must have a label.** `<label>` element with `htmlFor` or wrapping the input.
2. **Labels must be visible.** No placeholder-only labels.
3. **Error messages must be associated.** Use `aria-describedby` or visual proximity.
4. **Required fields must be indicated.** Visually (asterisk or text) and semantically (`required` attribute).
5. **Group related fields.** Use `<fieldset>` and `<legend>` for radio groups and checkbox groups.

### Current Implementation

| Requirement | Status |
|------------|--------|
| Labels visible | Complete — all labels are `block text-sm font-medium` above inputs |
| Error association | Partial — visual only, no `aria-describedby` |
| Required indication | Not implemented — no `required` attribute or visual marker |
| Field groups | Not implemented — no `<fieldset>` usage |

### Label Pattern

```tsx
<label className="block text-sm font-medium text-foreground mb-1.5">
  Field Name
</label>
```

### Error Pattern

```tsx
<div className="space-y-1.5">
  <label>Email</label>
  <Input error={hasError} errorMessage="Please enter a valid email" />
</div>
```

---

## Tables

### Requirements

1. **Use proper `<th>` elements** for headers.
2. **Add `scope="col"`** to column headers.
3. **Add `scope="row"`** to row headers (if applicable).
4. **Provide caption or aria-label** for table purpose.
5. **Keyboard navigable.** Tab through rows, Enter to select.

### Current Implementation

| Requirement | Status |
|------------|--------|
| `<th>` elements | Complete — `premium-table.tsx` |
| `scope` attributes | **Missing** |
| Table caption | **Missing** — no `<caption>` or `aria-label` |
| Keyboard navigation | Partial — Tab reaches rows, but no row-level keyboard interaction |

---

## Dialogs (Modals)

### Requirements

1. **Focus trapped** within modal when open.
2. **Close on Escape** key.
3. **Return focus** to trigger element on close.
4. **Descriptive title** for screen readers.
5. **Backdrop click** closes modal.

### Current Implementation

| Requirement | Status |
|------------|--------|
| Focus trap | **Not implemented** — focus can leave modal via Tab |
| Escape to close | Complete — `premium-modal.tsx` |
| Return focus | **Not implemented** |
| Descriptive title | Complete — `<ModalTitle>` |
| Backdrop click | Complete — `premium-modal.tsx` |

### Missing: Focus Trap

```tsx
// Planned implementation
import { useRef, useEffect } from 'react'

function useFocusTrap(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return

    const focusable = el.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    const handler = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    el.addEventListener('keydown', handler)
    first?.focus()
    return () => el.removeEventListener('keydown', handler)
  }, [ref])
}
```

---

## Dark Mode Accessibility

### Rules

1. **All text must meet contrast ratios** in both light and dark mode.
2. **Borders must be visible** — `rgba(255,255,255,0.06)` provides enough contrast on `#0a0a0b`.
3. **Focus rings must be visible** — `#7c6cf0` on `#0a0a0b` provides ~8:1 ratio.
4. **Interactive states must be distinguishable** — hover, active, and focus must all be visually distinct.
5. **Don't rely on border color alone** in dark mode — pair with background contrast.

---

## Accessibility Testing Checklist

### Automated Testing

- [ ] Run `axe-core` or `lighthouse` accessibility audit
- [ ] No WCAG 2.1 AA violations
- [ ] All images have `alt` text (or are decorative)
- [ ] All form inputs have labels

### Manual Testing

- [ ] Navigate entire app using only keyboard
- [ ] Verify focus ring is visible on every interactive element
- [ ] Verify modal focus trap works correctly
- [ ] Verify Escape closes modals
- [ ] Verify focus returns to trigger after modal close
- [ ] Test with screen reader (VoiceOver on Mac, NVDA on Windows)
- [ ] Verify all content is readable at 200% zoom
- [ ] Verify no horizontal scroll at 320px width
- [ ] Test with `prefers-reduced-motion: reduce` enabled
- [ ] Verify color is not the only way to convey information

### Tools

| Tool | Purpose | When |
|------|---------|------|
| Chrome DevTools Accessibility tab | Quick audit | Every PR |
| Lighthouse accessibility score | Automated audit | Every PR |
| axe-core | Comprehensive automated testing | CI pipeline |
| VoiceOver (macOS) | Screen reader testing | Before major releases |
| NVDA (Windows) | Screen reader testing | Before major releases |
| Colour Contrast Analyser | Manual contrast checking | When adding new colors |
