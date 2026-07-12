# Feature Specification

Version: 1.0
Status: Complete

---

# Design System Reconciliation

Reconcile design system documentation with the actual codebase, create missing UI primitives, and extract repeated inline patterns into shared components.

---

# Objective

The design docs (`design/02_COMPONENT_SYSTEM.md`, `design/07_UI_INVENTORY`) describe a target state that was never fully built. The actual codebase uses `@base-ui/react` (not Radix), has different styling conventions (`rounded-lg` vs `rounded-[6px]`, `h-8` vs `h-10`, `ring-1` vs `shadow-sm`), and is missing several UI primitives referenced in the design system.

This feature:
1. Updates design documentation to reflect the actual codebase
2. Creates the missing UI primitives (Badge, Table, Dialog, Textarea, Select)
3. Extracts repeated inline patterns into shared components (Alert, FormField, EmptyState)
4. Migrates existing pages to use the new components

---

# User Story

As a developer working on AI Agency OS,
I want a consistent, documented component library that matches the actual codebase,
So that I can build new features without reinventing patterns and without visual drift.

---

# Business Value

- **Consistency**: All pages use the same component patterns, reducing visual drift
- **Velocity**: New features can compose existing primitives instead of reinventing inline patterns
- **Maintainability**: Changing a pattern means editing one file, not five
- **Accuracy**: Design docs reflect what actually exists, not an aspirational target state

---

# Functional Requirements

- FR-1: Design docs updated to match actual @base-ui/react component styling
- FR-2: Badge component created with theme-safe status colors
- FR-3: Textarea component created matching Input styling conventions
- FR-4: Select component created matching Input styling conventions
- FR-5: Dialog/AlertDialog component created with focus trap, Escape, backdrop
- FR-6: Table component created as compound component
- FR-7: Alert component created with error/success/info/warning variants
- FR-8: FormField component created to wrap Label + Input + error message
- FR-9: EmptyState component created with icon + title + description + action
- FR-10: Existing pages migrated to use new components
- FR-11: Status badge migrated to use Badge with CSS variables (not hardcoded colors)

---

# Non-Functional Requirements

**Performance**
- No new runtime dependencies (build on existing @base-ui/react, Tailwind, Framer Motion)
- Bundle size impact < 5KB gzipped for all new components combined

**Security**
- No new attack surface (all components are presentational)

**Accessibility**
- Dialog: focus trap, Escape to close, ARIA attributes, `role="dialog"`
- All interactive elements: keyboard reachable, visible focus rings
- Badge: `role="status"` where appropriate
- Table: proper `<table>`, `<thead>`, `<tbody>` semantics

**Responsiveness**
- Table: horizontal scroll on mobile (`overflow-x-auto`)
- Dialog: full-width on mobile, centered on desktop
- All new components follow existing responsive patterns

**Dark Mode**
- Badge colors must use CSS variables or semantic Tailwind classes (not hardcoded light-mode palette)
- Dialog backdrop and content must work in both themes

---

# Technical Requirements

**Database**
- None

**Server Actions**
- None

**Validation**
- None (all components are presentational)

**Authorization**
- None (all components are presentational)

**Routing**
- None

**State Management**
- Dialog uses React Context (compound component pattern)
- All other components are stateless or use local state

**External Services**
- None

**New Dependencies**
- None (all built on existing @base-ui/react, Tailwind, class-variance-authority)

---

# UI Requirements

## New UI Primitives

### Badge (`components/ui/badge.tsx`)
- Compound component: `Badge`
- Variants: `default`, `secondary`, `success`, `destructive`, `warning`, `outline`
- Styling: `rounded-md px-2 py-0.5 text-xs font-medium`
- Colors: Use CSS variables where possible, semantic Tailwind for status colors
- Pattern from: `design/02_COMPONENT_SYSTEM.md` (Badges section)

### Textarea (`components/ui/textarea.tsx`)
- Single component: `Textarea`
- Styling: Match Input conventions (`h-8`, `rounded-lg`, `border border-input`, `ring-3 ring-ring/50`)
- Props: Standard textarea props + `error` boolean
- Pattern from: `design/02_COMPONENT_SYSTEM.md` (Inputs section)

### Select (`components/ui/select.tsx`)
- Compound component: `Select`, `SelectTrigger`, `SelectContent`, `SelectItem`, `SelectValue`
- Styling: Match Input conventions for trigger
- Build on: `@base-ui/react/select` if available, otherwise custom
- Pattern from: `design/02_COMPONENT_SYSTEM.md` (Inputs section)

### Dialog (`components/ui/dialog.tsx`)
- Compound component: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`, `DialogClose`
- Architecture: React Context pattern (similar to existing Sheet)
- Behavior: Focus trap, Escape to close, backdrop click to close, `z-50`
- Animation: Scale + fade (matching Sheet pattern)
- Build on: `@base-ui/react/dialog` (already used by Sheet)
- Pattern from: `design/02_COMPONENT_SYSTEM.md` (Modal/Dialog section)

### Table (`components/ui/table.tsx`)
- Compound component: `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, `TableFooter`
- Styling: Follow `design/02_COMPONENT_SYSTEM.md` patterns
- Pattern from: `design/02_COMPONENT_SYSTEM.md` (Tables section)

## New Shared Components

### Alert (`components/shared/alert.tsx`)
- Component: `Alert`
- Variants: `error`, `success`, `info`, `warning`
- Styling: `rounded-lg p-3 text-sm` with variant-specific colors
- Replaces: 7+ inline `bg-destructive/10` and `bg-primary/10` patterns

### FormField (`components/shared/form-field.tsx`)
- Compound component: `FormField`, `FormFieldLabel`, `FormFieldError`
- Styling: `space-y-2` wrapper with Label + children + error message
- Replaces: 9 inline form field patterns across client-form, login-form, register-form

### EmptyState (`components/shared/empty-state.tsx`)
- Component: `EmptyState`
- Props: `icon`, `title`, `description`, `action?`
- Styling: `flex flex-col items-center justify-center rounded-xl border border-dashed p-12`
- Replaces: 3 inline empty state patterns

## Page Migrations

| Page | File | Changes |
|------|------|---------|
| Client List | `components/clients/client-list.tsx` | Use Table, EmptyState |
| Client Form | `components/clients/client-form.tsx` | Use Textarea, Select, FormField, Alert |
| Client Detail | `components/clients/client-detail.tsx` | Use Alert |
| Status Badge | `components/clients/status-badge.tsx` | Use Badge component with CSS variables |
| Confirm Dialog | `components/clients/confirm-dialog.tsx` | Use Dialog component |
| Login Form | `components/auth/login-form.tsx` | Use FormField, Alert |
| Register Form | `components/auth/register-form.tsx` | Use FormField, Alert |

## Design Doc Updates

| Doc | Changes |
|-----|---------|
| `design/01_DESIGN_BIBLE.md` | Update radius conventions (rounded-lg, not rounded-[6px]), height conventions (h-8 default, not h-10), elevation (ring-1, not shadow-sm) |
| `design/02_COMPONENT_SYSTEM.md` | Update all 12 existing component specs to match actual @base-ui/react styling. Remove premium-* naming. |
| `design/07_UI_INVENTORY.md` | Remove premium-* references. Update Badge, Table, Dialog, Textarea, Select from "Planned" to "In Progress" |

---

# Database Changes

None.

---

# API / Server Actions

None.

---

# Validation

None required (all components are presentational).

---

# Authorization

None required (all components are presentational).

---

# Testing Plan

**Manual**
- Visual parity: Compare each migrated page before/after
- Theme toggle: Verify all components work in light and dark mode
- Keyboard: Tab through all interactive elements, verify focus rings
- Dialog: Test Escape, backdrop click, focus trap
- Table: Test horizontal scroll on mobile viewport

**Vitest**
- Unit tests for Badge variant rendering
- Unit tests for Dialog open/close behavior
- Unit tests for Alert variant rendering

**Playwright**
- E2E: Navigate to each migrated page, verify no console errors
- E2E: Open/close Dialog, verify focus trap

---

# Acceptance Criteria

- [ ] Design docs updated to reflect actual codebase
- [ ] Badge component created with 6 variants
- [ ] Textarea component created matching Input styling
- [ ] Select component created matching Input styling
- [ ] Dialog component created with focus trap, Escape, backdrop
- [ ] Table compound component created
- [ ] Alert component created with 4 variants
- [ ] FormField component created
- [ ] EmptyState component created
- [ ] status-badge.tsx migrated to use Badge
- [ ] confirm-dialog.tsx migrated to use Dialog
- [ ] client-list.tsx migrated to use Table, EmptyState
- [ ] client-form.tsx migrated to use Textarea, Select, FormField, Alert
- [ ] client-detail.tsx migrated to use Alert
- [ ] login-form.tsx migrated to use FormField, Alert
- [ ] register-form.tsx migrated to use FormField, Alert
- [ ] TypeScript check passes
- [ ] Lint check passes
- [ ] Build passes
- [ ] All pages render identically before/after migration
- [ ] Dark mode works correctly for all new components

---

# Risks

1. **Dialog complexity**: Focus trap and accessibility are non-trivial. Mitigation: Build on `@base-ui/react/dialog` which already handles focus management (used by Sheet).
2. **Select styling**: Browser-native `<select>` has hard-to-override styling. Mitigation: Use `@base-ui/react/select` if available, or build a custom select with proper styling.
3. **Visual drift during migration**: Migrated pages may look slightly different. Mitigation: Side-by-side comparison during migration, use the QA checklist from `design/06_QA_CHECKLIST.md`.
4. **Scope creep**: Design docs list ~15 "Planned" components. Mitigation: This feature only creates the 5 UI primitives + 3 shared components listed above. Rest are future features.

---

# Future Enhancements

- Command palette (`⌘K` search)
- Charts (Area, Bar, Pie/Donut, Line)
- AI chat interface
- Timeline component
- Date range / multi-select filters
- Custom 404/500 pages
- `lib/animations.ts` (page entrance, progress bar, modal animations)
- Skeleton loading states for all pages
- Toast notification system (beyond basic sonner)

---

# Definition of Done

- [ ] All acceptance criteria met
- [ ] Design docs accurately reflect the codebase
- [ ] No hardcoded colors in any component (all use CSS variables or semantic Tailwind)
- [ ] All new components are accessible (keyboard, ARIA, focus management)
- [ ] All migrated pages pass the QA checklist (`design/06_QA_CHECKLIST.md`)
- [ ] TypeScript strict mode passes
- [ ] Lint passes
- [ ] Build passes
- [ ] Ready for production

---

# Changelog Entry

## v0.4.0 — Design System Reconciliation

### Added
- Badge component (`components/ui/badge.tsx`) with 6 variants
- Textarea component (`components/ui/textarea.tsx`)
- Select component (`components/ui/select.tsx`)
- Dialog component (`components/ui/dialog.tsx`) with focus trap and accessibility
- Table component (`components/ui/table.tsx`) as compound component
- Alert component (`components/shared/alert.tsx`) with 4 variants
- FormField component (`components/shared/form-field.tsx`)
- EmptyState component (`components/shared/empty-state.tsx`)

### Changed
- Updated design docs to reflect actual @base-ui/react component library
- Migrated client-list to use Table and EmptyState
- Migrated client-form to use Textarea, Select, FormField, Alert
- Migrated client-detail to use Alert
- Migrated status-badge to use Badge with theme-safe colors
- Migrated confirm-dialog to use Dialog
- Migrated login-form to use FormField, Alert
- Migrated register-form to use FormField, Alert

### Fixed
- Status badge colors now use CSS variables instead of hardcoded Tailwind palette
- Confirm dialog now uses proper Dialog component with focus trap
- Form fields now have consistent spacing and error messaging
