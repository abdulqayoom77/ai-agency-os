# ADR-0001: Dashboard Shell Architecture

Status: Accepted
Date: 2026-07-11
Feature: Dashboard Shell (context/features/foundation/dashboard-shell.md)

---

## Context

AI Agency OS requires a foundational application shell that will be reused across all authenticated pages. This shell must provide responsive navigation, consistent layout structure, and a foundation for future module expansion.

The project uses Next.js 16 App Router, React 19, Tailwind CSS v4, and shadcn/ui v4 (base-nova style).

---

## Decision

### 1. Route Group Architecture

Use Next.js route groups to isolate the dashboard layout:

```
src/app/
├── (dashboard)/
│   ├── layout.tsx      # Dashboard shell layout
│   ├── page.tsx        # Dashboard at root "/"
│   └── ...
├── layout.tsx          # Root layout (providers only)
└── ...
```

The dashboard lives at the root path `/` via the `(dashboard)` route group. This preserves clean URLs while allowing future route groups for `(auth)` and `(marketing)` without URL prefix changes.

**Alternatives considered:**
- `/dashboard` prefix route: Rejected because it adds an unnecessary URL segment for what is the primary application view.

### 2. Sidebar: shadcn Sidebar Component

Install and build upon shadcn's sidebar component rather than implementing from scratch.

**Rationale:**
- Provides collapsible sidebar with cookie-based state persistence
- Mobile Sheet drawer behavior built-in
- Keyboard shortcut (Ctrl+B) for toggle
- Accessible by default (ARIA, focus management)
- Follows project convention of reusing shadcn primitives

**Trade-off:** The shadcn sidebar is a larger component (~720 lines) with features we don't yet need (rail, sub-menus, skeletons). This is acceptable because it is well-tested, follows base-ui patterns, and avoids duplicating accessibility work.

### 3. Component Decomposition

Layout components are split by responsibility into `src/components/layout/`:

| Component | Responsibility | Client? |
|-----------|---------------|---------|
| `Logo` | Brand display, home link | No |
| `NavItem` | Single nav link with active detection | Yes (`usePathname`) |
| `DashboardSidebar` | Sidebar composition with nav groups | Yes (wraps shadcn) |
| `UserMenu` | Avatar + dropdown (placeholder) | Yes (dropdown state) |
| `ThemeToggle` | Light/dark mode switch | Yes (`useTheme`) |
| `CommandPaletteTrigger` | Visual placeholder for Cmd+K | Yes (button) |
| `TopNavigation` | Sticky top bar composition | Yes (sidebar trigger) |
| `DashboardLayout` | Full shell wrapper | Yes (sidebar provider) |

**Rationale:** Each component has a single responsibility. Client Components are limited to those requiring hooks or event handlers. Server Components are preferred where possible (Logo was originally Server, but lives inside a Client subtree).

### 4. Navigation Configuration

Navigation is configuration-driven via `src/config/navigation.ts` using a shared `NavigationItem` type from `src/types/navigation.ts`.

```ts
interface NavigationItem {
  label: string
  href: string
  icon: LucideIcon
  comingSoon?: boolean
  badge?: string
}
```

Navigation is split into `mainNavigation` and `bottomNavigation` arrays to support visual grouping in the sidebar (main items vs. settings/footer).

**`comingSoon` vs `disabled`:** The `comingSoon` property specifically marks unimplemented features, distinguishing them from permission-based or subscription-based disabled states that may be introduced later.

### 5. Provider Architecture

Providers are composed in the root layout:

```tsx
<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
  {children}
  <Toaster />
</ThemeProvider>
```

The `TooltipProvider` (required by shadcn sidebar) is placed inside `DashboardLayout` rather than the root layout, keeping it scoped to the dashboard context.

### 6. Sidebar CSS Variables

The project already defines sidebar-specific CSS variables in `globals.css` (sidebar, sidebar-foreground, sidebar-primary, sidebar-accent, sidebar-border). These are mapped to Tailwind utility classes via `@theme inline`, enabling `bg-sidebar`, `text-sidebar-foreground`, etc. No additional theme configuration was needed.

---

## Consequences

### Positive

- Dashboard accessible at clean `/` URL
- Responsive sidebar works on mobile (Sheet drawer), tablet, and desktop
- Configuration-driven navigation makes adding future modules trivial
- Theme toggle and Toaster are globally available
- Component decomposition enables independent testing and modification
- shadcn sidebar provides battle-tested accessibility

### Negative

- shadcn sidebar component adds ~720 lines to the codebase (mostly unused sub-components)
- All layout components are Client Components due to sidebar provider context
- `TooltipProvider` is scoped to dashboard layout (must be added separately for other route groups)

### Neutral

- Future route groups `(auth)`, `(marketing)` will need their own layout wrappers
- Navigation items with `comingSoon: true` are visually disabled; actual feature gating will require additional logic when auth is implemented

---

## References

- Feature spec: `context/features/foundation/dashboard-shell.md`
- Architecture: `context/standards/architecture.md`
- UI Guidelines: `context/standards/ui-guidelines.md`
- Project Structure: `context/standards/project-structure.md`
- shadcn Sidebar: `src/components/ui/sidebar.tsx`
