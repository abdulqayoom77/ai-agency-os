# 03 — Development Workflow

The process for building, reviewing, and shipping UI in AI Agency OS. This document defines rules for developers and AI coding agents.

---

## Feature Development Process

```
Feature Request
       │
       ▼
  1. Research
       │  • Read 01_DESIGN_BIBLE.md for visual rules
       │  • Read 02_COMPONENT_SYSTEM.md for existing components
       │  • Read 04_PAGE_BLUEPRINTS.md if page exists
       │  • Check design-review/ for historical context
       │
       ▼
  2. Plan
       │  • List components to reuse
       │  • List components to create (if any)
       │  • Define page layout (grid, sections)
       │  • Define interactions and states
       │  • Define responsive behavior
       │
       ▼
  3. Implement
       │  • Follow component patterns exactly
       │  • Use shared animations from lib/animations.ts
       │  • Use design tokens (CSS custom properties)
       │  • Write accessible markup
       │
       ▼
  4. Self-Review
       │  • Run 06_QA_CHECKLIST.md against your work
       │  • Test light and dark mode
       │  • Test responsive breakpoints
       │  • Test keyboard navigation
       │
       ▼
  5. Submit
       │  • PR with screenshot of light + dark mode
       │  • Note any deviations from design system
       │  • Note any new components created
       │
       ▼
  6. Merge
       • Only after passing QA checklist
       • Update this documentation if new components/pages added
```

---

## Rules for Creating New Components

### Before Creating

1. Search `components/ui/premium-*` for an existing component that can do the job.
2. Search `components/layout/` for layout-level solutions.
3. Check if the pattern exists in a page content file (e.g., `components/dashboard/content.tsx`) and can be extracted.

### When Creating

1. **Location:** Place in `components/ui/` if reusable. Place in `components/{feature}/` if feature-specific.
2. **Naming:** Use `premium-` prefix for UI primitives (e.g., `premium-tabs.tsx`). Use descriptive names for features.
3. **Variants:** Use `class-variance-authority` (cva) for all variant-based components.
4. **Forward ref:** All UI primitives must use `React.forwardRef`.
5. **Display name:** All components must set `.displayName`.
6. **cn() utility:** Always use the `cn()` function from `lib/utils.ts` for class merging.
7. **Exports:** Export both the component and the variants constant.

### Component Template

```typescript
'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const myComponentVariants = cva(
  'base-classes-here',
  {
    variants: {
      variant: {
        default: '...',
        secondary: '...',
      },
      size: {
        sm: '...',
        default: '...',
        lg: '...',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface MyComponentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof myComponentVariants> {}

const MyComponent = React.forwardRef<HTMLDivElement, MyComponentProps>(
  ({ className, variant, size, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(myComponentVariants({ variant, size, className }))}
      {...props}
    />
  )
)
MyComponent.displayName = 'MyComponent'

export { MyComponent, myComponentVariants }
```

---

## Rules for Modifying Existing Components

1. **Never change default behavior** without updating all usage sites.
2. **Never remove a variant** — deprecate it instead.
3. **Never change the API** (props) without updating documentation.
4. **Always maintain backward compatibility** — add new props as optional.
5. **Test in both light and dark mode** after any change.
6. **Update 02_COMPONENT_SYSTEM.md** after any modification.

---

## Rules for Maintaining Consistency

### Class Conventions

| Pattern | Exact Class |
|---------|-------------|
| Page container | `p-8 max-w-[1400px] space-y-6` |
| Page title | `text-2xl font-semibold text-foreground tracking-tight` |
| Page subtitle | `text-sm text-muted-foreground mt-1` |
| Section header | `text-xs font-semibold text-muted-foreground uppercase tracking-wider` |
| Card default | `border-0 bg-card shadow-sm` |
| Card interactive | `border-0 bg-card shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer` |
| CTA button | `<Button size="sm" className="h-9">` |
| Filter input | `className="pl-9 h-9 bg-muted/50 border-0"` |
| Filter tab | `px-3 py-1.5 text-xs font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-150 capitalize` |
| Show on hover | `opacity-0 group-hover:opacity-100 transition-opacity duration-150` |
| Status dot | `h-1.5 w-1.5 rounded-full` or `h-2 w-2 rounded-full` |
| Section spacing | `space-y-6` (vertical), `gap-5` (grid), `gap-4` (compact grid) |

### Animation Rules

1. All page content uses `pageContainerVariants` and `pageItemVariants` from `lib/animations.ts`.
2. No inline animation definitions in content files.
3. Spring animations for structural changes (sidebar collapse): `stiffness: 400, damping: 35`.
4. Ease animations for content entrance: `[0.25, 0.1, 0.25, 1]`.
5. Never use `transition-all` on containers. Only on individual interactive elements.

### Color Rules

1. Use CSS custom properties (`text-foreground`, `bg-card`, etc.) not hardcoded colors.
2. Status colors can use Tailwind classes directly (`text-emerald-500`, `bg-rose-500`).
3. Brand gradients use hardcoded hex values (they span the CSS custom property spectrum).
4. Dark mode borders: Always `rgba(255,255,255,0.06)`, never hardcoded light-mode colors.

---

## Rules for AI Coding Agents

### Context Requirements

Before writing any UI code, the agent must:

1. Read `01_DESIGN_BIBLE.md` — understand the visual language.
2. Read `02_COMPONENT_SYSTEM.md` — understand available components.
3. Read the target page in `04_PAGE_BLUEPRINTS.md` — understand the blueprint.
4. Read the nearest existing component file — understand code conventions.

### Code Generation Rules

1. **Reuse first.** Never create a new component if an existing one can be extended.
2. **Copy patterns.** Match the exact class strings from existing implementations.
3. **No creativity.** Follow the established patterns exactly. Deviation requires justification.
4. **No comments.** Do not add comments to code unless explicitly requested.
5. **No placeholders.** Use real data from the mock data patterns in existing files.
6. **No new libraries.** Use only: React, Next.js, Framer Motion, lucide-react, class-variance-authority, clsx, tailwind-merge.
7. **No new design tokens.** Use existing CSS custom properties. New tokens require approval.
8. **Always include loading states.** Buttons that trigger async actions must have `isLoading` prop.
9. **Always include error states.** Forms must have `error` and `errorMessage` props on inputs.
10. **Always include empty states.** Lists must handle zero items gracefully.

### File Structure Rules

```
app/
  {page}/page.tsx          ← Thin wrapper: imports layout + content component
components/
  layout/
    app-layout.tsx          ← Shell: sidebar + top-nav + content area
    sidebar.tsx             ← Navigation sidebar
    top-nav.tsx             ← Top navigation bar
  ui/
    premium-button.tsx      ← Button component
    premium-badge.tsx       ← Badge component
    premium-input.tsx       ← Input component
    premium-card.tsx        ← Card component
    premium-modal.tsx       ← Modal component
    premium-table.tsx       ← Table component
  {feature}/
    content.tsx             ← Page content (the actual UI)
lib/
  animations.ts             ← Shared animation variants
  utils.ts                  ← cn() utility
```

### Page File Pattern

Every page file is a thin wrapper:

```typescript
'use client'

import { AppLayout } from '@/components/layout/app-layout'
import { FeatureContent } from '@/components/feature/content'

export default function FeaturePage() {
  return (
    <AppLayout>
      <FeatureContent />
    </AppLayout>
  )
}
```

---

## Code Style Rules

1. **TypeScript** — All files must be `.tsx` or `.ts`. No `.jsx` or `.js`.
2. **Strict mode** — TypeScript strict mode is enabled.
3. **Imports** — Use `@/` path alias (maps to project root).
4. **Semicolons** — Use semicolons.
5. **Quotes** — Use single quotes in TypeScript.
6. **Trailing commas** — Use trailing commas in multi-line structures.
7. **Component naming** — PascalCase for components, camelCase for functions/variables.
8. **File naming** — kebab-case for files (`premium-button.tsx`), PascalCase for components (`Button`).
9. **Props interface** — Define as `ComponentProps` extending HTML element attributes.
10. **Forward ref** — Use `React.forwardRef` for all UI primitives.

---

## Review Checklist for PRs

Before merging any UI PR:

- [ ] Follows existing patterns (no invented patterns)
- [ ] Uses existing components (no unnecessary new components)
- [ ] Uses design tokens (no hardcoded colors except brand gradients)
- [ ] Has consistent spacing (`space-y-6`, `gap-5`, etc.)
- [ ] Works in light mode
- [ ] Works in dark mode
- [ ] Is keyboard navigable
- [ ] Has focus indicators
- [ ] Has loading states for async actions
- [ ] Has empty states for lists
- [ ] Uses shared animations (no inline animation definitions)
- [ ] Passes `next build` without errors
- [ ] Documentation is updated (02_COMPONENT_SYSTEM.md, 04_PAGE_BLUEPRINTS.md)
