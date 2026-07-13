# Feature Specification

Version: 1.0
Status: In Progress

---

# UI/UX Redesign

Redesign the entire application UI/UX to achieve world-class, premium SaaS quality matching Linear, Vercel, and Stripe.

---

# Objective

The current application has solid component architecture but looks like a stock shadcn/ui template. The design bible describes a premium indigo-branded experience; the implementation is grayscale with no brand identity. This redesign implements what the design bible already specifies.

---

# Business Value

- Establishes brand identity (indigo palette)
- Creates premium first impression (auth gradient panels)
- Improves daily UX (dashboard hero card, entrance animations)
- Matches competitor quality bar (Linear, Vercel, Stripe)

---

# Scope

- Design token foundation (globals.css)
- Component updates (Badge, Alert, Button, Card, Dialog, etc.)
- Layout shell (TopNav, Sidebar)
- Auth pages (split-panel layout)
- Dashboard (hero card, AI insights gradient)
- Entrance animations (Framer Motion)
- Documentation updates

---

# Non-Functional Requirements

- Performance: No layout shift, sub-200ms interactions
- Accessibility: WCAG AA contrast, keyboard nav, focus states
- Responsiveness: Mobile-first, progressive disclosure

---

# Technical Plan

## Dependencies
- Install: framer-motion
- Verify: Geist Mono font availability

## Files to Create
- src/lib/animations.ts
- src/providers/animations-provider.tsx

## Files to Modify
- src/app/globals.css (design tokens)
- src/components/ui/badge.tsx (semantic tokens)
- src/components/ui/alert.tsx (semantic tokens)
- src/components/ui/button.tsx (transitions)
- src/components/ui/card.tsx (elevation)
- src/components/ui/dialog.tsx (overlay)
- src/components/ui/sheet.tsx (overlay consistency)
- src/components/ui/table.tsx (borders)
- src/components/ui/input.tsx (transitions)
- src/components/ui/textarea.tsx (transitions)
- src/components/shared/empty-state.tsx (responsive padding)
- src/components/shared/stat-card.tsx (font-mono)
- src/components/shared/form-field.tsx (spacing)
- src/components/layout/user-menu.tsx (fix Radix variable)
- src/components/layout/top-navigation.tsx (sticky, breadcrumbs, search)
- src/components/layout/sidebar.tsx (section labels, gradient logo)
- src/components/auth/auth-card.tsx (split-panel)
- src/components/auth/login-form.tsx (enhancements)
- src/components/auth/register-form.tsx (enhancements)
- src/components/dashboard/dashboard-hero.tsx (gradient hero)
- src/components/dashboard/ai-insights-card.tsx (dark gradient)
- src/components/dashboard/kpi-cards.tsx (font-mono, hover)
- src/components/dashboard/activity-card.tsx (color-coded icons)
- src/components/dashboard/quick-actions.tsx (remove disabled)
- src/components/clients/client-list.tsx (animations)
- src/components/clients/client-detail.tsx (animations, fix double error)
- src/app/(dashboard)/clients/page.tsx (PageHeader)
- src/app/(dashboard)/dashboard/page.tsx (animations)
- src/app/layout.tsx (add AnimationsProvider)

---

# Validation

N/A — no data model changes

---

# Authorization

N/A — no auth logic changes

---

# Acceptance Criteria

- [ ] Indigo brand colors applied to globals.css
- [ ] Semantic color tokens (success, warning, info) added
- [ ] Badge and Alert use semantic tokens
- [ ] Button transitions standardized
- [ ] Dialog/Sheet overlays consistent
- [ ] TopNav sticky with backdrop-blur
- [ ] Breadcrumbs in TopNav
- [ ] Auth pages have gradient brand panel
- [ ] Dashboard has Revenue Hero Card
- [ ] Dashboard has dark gradient AI Insights
- [ ] Entrance animations on all pages
- [ ] Framer Motion installed and configured
- [ ] Documentation updated
- [ ] TypeScript: zero errors
- [ ] Lint: zero errors
- [ ] Build: successful

---

# Definition of Done

- All acceptance criteria satisfied
- Lint passes
- Build passes
- Documentation updated
- Ready for production

---

# Changelog Entry

```
## v0.5.0 - UI/UX Redesign

### Added
- Indigo brand color system
- Semantic color tokens (success, warning, info)
- Entrance animations via Framer Motion
- Dashboard Revenue Hero Card
- Dashboard AI Insights dark gradient
- Auth split-panel layout with gradient brand panel
- TopNav sticky backdrop-blur header with breadcrumbs
- Sidebar section group labels
- PageHeader component

### Changed
- All components use semantic color tokens
- Button transitions standardized to transition-colors
- Dialog/Sheet overlays consistent
- Badge/Alert success/warning/info variants use design tokens
- PageContainer max-width increased to 1400px
- StatCard values use font-mono

### Fixed
- UserMenu Radix CSS variable reference removed
- TopNav disabled "New" button removed
- ClientDetail double error reporting removed
```
