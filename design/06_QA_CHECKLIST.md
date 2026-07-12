# 06 — QA Checklist

Every UI change must pass this checklist before merging. Check each item. If any item fails, the PR cannot merge.

---

## How to Use

1. Copy this checklist into your PR description.
2. Check each item as you verify it.
3. Add screenshots for visual changes (light + dark mode).
4. Note any items you cannot check and why.

---

## Visual Consistency

- [ ] Page uses `p-8 max-w-[1400px] space-y-6` container pattern
- [ ] Page title uses `text-2xl font-semibold text-foreground tracking-tight`
- [ ] Page subtitle uses `text-sm text-muted-foreground mt-1`
- [ ] CTA buttons use `<Button size="sm" className="h-9">`
- [ ] Cards use `border-0 bg-card shadow-sm` as default
- [ ] Interactive cards add `hover:shadow-md transition-all duration-200 cursor-pointer`
- [ ] No invented patterns — all patterns match existing implementations

## Spacing

- [ ] Vertical section spacing is `space-y-6` (not `space-y-8`)
- [ ] Grid gaps are `gap-5` (standard) or `gap-4` (compact)
- [ ] Card internal padding is `p-6` (standard) or `p-5` (compact) or `p-4` (kanban)
- [ ] Page padding is `p-8` on all content pages
- [ ] Inline element gaps are `gap-2` or `gap-3`
- [ ] Filter buttons use `gap-1.5` between them
- [ ] Form field labels have `mb-1.5` spacing

## Typography

- [ ] No `text-base` (16px) used for body content in app shell
- [ ] All headings use `tracking-tight`
- [ ] Numeric data uses `font-mono`
- [ ] Status labels use `text-[10px] font-semibold uppercase tracking-wider`
- [ ] Section labels use `text-[10px] font-semibold tracking-[0.08em] uppercase`
- [ ] Metadata uses `text-xs text-muted-foreground`
- [ ] No text longer than 2 lines without truncation (`truncate` class)

## Colors

- [ ] All colors use CSS custom properties (`text-foreground`, `bg-card`, etc.)
- [ ] No hardcoded light-mode-only colors in components
- [ ] Status colors use Tailwind palette (`text-emerald-500`, `bg-rose-500`, etc.)
- [ ] Brand gradients use hardcoded hex values (not custom properties)
- [ ] Dark mode borders use `rgba(255,255,255,0.06)`, not solid colors

## Icons

- [ ] All icons from `lucide-react` only
- [ ] Default icon size is `h-4 w-4`
- [ ] Sidebar icons use `h-[18px] w-[18px]`
- [ ] Icon stroke width is `1.75` (default) or `2` (emphasis)
- [ ] Icon-only buttons have minimum `h-8 w-8` touch target
- [ ] Icons in navigation pair with text labels

## Animations

- [ ] Page content uses `pageContainerVariants` + `pageItemVariants` from `lib/animations.ts`
- [ ] No inline animation definitions in content files
- [ ] Spring animations use `stiffness: 400, damping: 35` for structural changes
- [ ] Progress bar animations use `duration: 0.8` with `[0.25, 0.1, 0.25, 1]` easing
- [ ] No `transition-all` on containers or layout elements
- [ ] Hover transitions use `duration-150` or `duration-200`
- [ ] Card hover uses `hover:shadow-md transition-all duration-200`
- [ ] Show-on-hover uses `opacity-0 group-hover:opacity-100 transition-opacity duration-150`

## Accessibility

- [ ] All interactive elements are reachable via keyboard (Tab)
- [ ] Focus rings are visible: `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`
- [ ] Modals trap focus and close on Escape
- [ ] Icon-only buttons have accessible labels
- [ ] Form inputs have associated labels
- [ ] Color is not the only way to convey information (paired with text/icons)
- [ ] Touch targets are minimum 32px × 32px

## Responsive

- [ ] Tested at 375px (mobile), 768px (tablet), 1024px+ (desktop)
- [ ] Tables scroll horizontally on mobile
- [ ] Grid layouts collapse to single column on mobile
- [ ] Auth pages hide brand panel on mobile, show mobile logo
- [ ] Sidebar does not overflow on narrow viewports
- [ ] No horizontal overflow on any screen size
- [ ] Content does not become unreadable at any breakpoint

## Dark Mode

- [ ] Tested in dark mode (toggle via TopNav Sun/Moon button)
- [ ] All text is readable against dark backgrounds
- [ ] Cards are distinguishable from page background (`--card` vs `--background`)
- [ ] Borders use `rgba(255,255,255,0.06)`
- [ ] Shadows are subtle or invisible (surface contrast does the work)
- [ ] Brand gradient is visible and not washed out
- [ ] Status colors are readable on dark backgrounds
- [ ] Input backgrounds are distinguishable from card backgrounds
- [ ] Focus rings are visible in dark mode

## Loading States

- [ ] All async button actions have `isLoading` prop support
- [ ] Loading buttons show spinner and are disabled
- [ ] No layout shift during loading
- [ ] Skeleton states planned for data-heavy pages (not yet implemented)

## Empty States

- [ ] Lists handle zero items gracefully
- [ ] Kanban columns show "No tasks" empty state
- [ ] Filter results show appropriate empty state when no matches
- [ ] Empty states use `border-dashed border-border/50` pattern

## Error States

- [ ] Form inputs support `error` and `errorMessage` props
- [ ] Error messages use `text-destructive` color
- [ ] Error inputs have `border-destructive focus-visible:ring-destructive`
- [ ] Form submission errors are handled gracefully

## Keyboard Support

- [ ] All buttons are activatable with Enter/Space
- [ ] Modals close with Escape key
- [ ] Tab order follows visual layout
- [ ] No keyboard traps (except modal focus trap, which is intentional)
- [ ] Filter tabs are focusable

## Screen Reader Support

- [ ] Page structure uses semantic HTML (`nav`, `main`, `aside`, `header`)
- [ ] Navigation is wrapped in `<nav>` element
- [ ] Modal close button has `<span className="sr-only">Close</span>`
- [ ] Status indicators have text alternatives
- [ ] Interactive elements have descriptive text

## Component Reuse

- [ ] No new components created without checking `02_COMPONENT_SYSTEM.md`
- [ ] Existing components are used before creating new ones
- [ ] New components follow the cva + forwardRef pattern
- [ ] New components are added to `02_COMPONENT_SYSTEM.md`
- [ ] No duplicate component implementations

## Design System Compliance

- [ ] All design tokens from `globals.css` are used correctly
- [ ] No new CSS custom properties added without approval
- [ ] Border radius follows the token system (8px default, 6px buttons, 4px badges)
- [ ] Shadows follow the elevation system (sm → md → lg → 2xl)
- [ ] No `!important` rules in component styles

## Build

- [ ] `next build` completes without errors
- [ ] No TypeScript errors
- [ ] No unused imports
- [ ] No console warnings in development mode

## Documentation

- [ ] `02_COMPONENT_SYSTEM.md` updated if new component added
- [ ] `04_PAGE_BLUEPRINTS.md` updated if new page added or layout changed
- [ ] `05_ANIMATIONS_AND_MOTION.md` updated if new animation pattern added
- [ ] PR description notes any design system deviations

---

## Screenshot Requirements

For any visual change, attach screenshots of:

1. **Light mode — Desktop** (1440px+)
2. **Dark mode — Desktop** (1440px+)
3. **Light mode — Mobile** (375px)
4. **Any modals/drawers** in both modes
5. **Any new empty states or error states**

---

## Sign-Off

| Check | Status | Notes |
|-------|--------|-------|
| Visual consistency | ☐ | |
| Spacing | ☐ | |
| Typography | ☐ | |
| Colors | ☐ | |
| Icons | ☐ | |
| Animations | ☐ | |
| Accessibility | ☐ | |
| Responsive | ☐ | |
| Dark mode | ☐ | |
| Loading states | ☐ | |
| Empty states | ☐ | |
| Error states | ☐ | |
| Keyboard support | ☐ | |
| Screen reader | ☐ | |
| Component reuse | ☐ | |
| Design system | ☐ | |
| Build passes | ☐ | |
| Documentation | ☐ | |
