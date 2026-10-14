# Design System Overhaul — UI/UX Premium Quality Spec

## Problem Statement

ContextOS has a solid technical foundation — OKLCH color system, 20+ UI components, framer-motion animations, dark mode — but the UI/UX feels like a well-built admin template rather than a polished product. Card styling is inconsistent (5 different patterns), typography and spacing are ad-hoc (no formal tokens), the top nav is mostly empty, mobile relies solely on a hamburger menu, and AI features are buried in sidebars rather than being contextually integrated. The app lacks the visual discipline, interaction quality, and information density that define premium SaaS products like Linear, Vercel, Raycast, and Stripe.

## Solution

Build a comprehensive, token-driven design system from the ground up, then systematically retrofit every component and page. The design system becomes the single source of truth — all typography, spacing, color, elevation, motion, and accessibility decisions are encoded as tokens. Components consume tokens rather than making ad-hoc styling decisions. Pages are composed from standardized components rather than custom layouts. The result is a consistent, premium, AI-native interface where every pixel serves a purpose.

## User Stories

### Design Foundations

1. As a developer, I want a formal typography scale (Display, H1, H2, H3, Body, Body Small, Caption, Label) defined as CSS tokens, so I never have to guess font sizes or weights
2. As a developer, I want a spacing scale (4, 8, 12, 16, 24, 32, 48, 64px) defined as CSS tokens, so spacing is consistent across every component
3. As a developer, I want elevation/shadow tokens (subtle, default, elevated, overlay, modal), so shadows are consistent and meaningful
4. As a developer, I want gradient tokens (gradient-brand, gradient-surface, gradient-success, gradient-warning, gradient-ai), so gradients are reusable and themeable
5. As a developer, I want semantic text role tokens (Primary, Secondary, Tertiary, Disabled, Inverse) instead of arbitrary opacity values, so text hierarchy is consistent
6. As a developer, I want a chart palette (Chart-1 through Chart-8) defined as tokens, so data visualizations are consistent
7. As a developer, I want motion tokens (duration, easing, stagger) documented as a formal system, so animations follow consistent timing
8. As a designer, I want all tokens to work in both light and dark themes, so the design system is themeable from a single source of truth

### Card Hierarchy

9. As a user, I want Primary Cards for default content (dashboard widgets, forms, analytics, AI panels), so I can immediately identify standard content containers
10. As a user, I want Elevated/Glass Cards for hero sections and featured content, so important information stands out visually
11. As a user, I want Minimal/Bordered Cards for lists and tables, so data-dense content is readable and scannable
12. As a developer, I want all card variants to share the same design language (spacing, border-radius, typography, motion), so the interface feels cohesive

### Surface Hierarchy

13. As a user, I want glass surfaces on navigation and high-impact areas (sidebar, top nav, AI insights, modals), so the interface feels premium and layered
14. As a user, I want solid surfaces on data-dense content (forms, tables, lists, settings), so readability is never sacrificed for aesthetics
15. As a user, I want a subtle branded page background with gentle gradients, so the app feels atmospheric without being distracting

### Navigation Philosophy

16. As a user, I want the sidebar to be my command center with primary navigation, contextual shortcuts (Quick Actions), and recent items, so I can move quickly through the app
17. As a user, I want the top nav to be a global command center with search, command palette, notifications, and contextual actions, so I can perform global actions from anywhere
18. As a user, I want page-level actions to be context-specific (e.g., "Create Task" on Tasks page), so actions are always relevant to my current context
19. As a user, I want the collapsed sidebar to preserve all functionality via icon-only buttons with tooltips, so collapsing the sidebar doesn't reduce my capability

### Top Navigation

20. As a user, I want breadcrumbs in the top nav so I can see where I am and navigate back easily
21. As a user, I want an AI-powered universal search in the center of the top nav that understands natural language queries
22. As a user, I want contextual actions in the top nav that change based on the current page (e.g., "New Project" on Projects page)
23. As a user, I want workspace controls (notifications, theme toggle, help, profile) in the far right of the top nav
24. As a mobile user, I want the top nav to show only essential controls, with other actions accessible via the command palette

### Mobile Navigation

25. As a mobile user, I want a bottom tab bar with 4-5 primary modules (Dashboard, Projects, Tasks, Clients, AI), so I can navigate with one hand
26. As a mobile user, I want a Floating Action Button (FAB) for quick creation actions (New Project/Task/Client/Note), so common actions are always one tap away
27. As a mobile user, I want the FAB to open a speed-dial or bottom sheet with all creation options, so I have quick access to every creation action
28. As a mobile user, I want the hamburger menu for secondary modules (Knowledge Base, Files, Settings), so less-frequent actions don't clutter the bottom bar
29. As a developer, I want the FAB to eventually evolve into an AI Action Button, so users can trigger AI workflows from anywhere in the app

### Dashboard

30. As a user, I want the dashboard to answer "What's happening?" with an AI-generated workspace summary in the Executive Hero section
31. As a user, I want the dashboard to answer "What needs my attention?" with an Action Center showing overdue tasks, approvals, and blocked projects
32. As a user, I want the dashboard to answer "What should I do next?" with AI recommendations and one-click actions
33. As a user, I want Business Health KPIs (project progress, team workload, client health) in an executive-friendly format
34. As a user, I want AI Insights that proactively surface trends, risks, and opportunities from workspace data
35. As a user, I want Recent Activity as a lightweight timeline for context, positioned below actionable content
36. As a user, I want zero filler widgets — every section must drive an action or provide critical context

### AI Panel

37. As a user, I want the AI panel to be contextual — it slides in when I trigger an AI action, not permanently occupying screen space
38. As a desktop user, I want the AI panel to be resizable, so I can adjust its width based on the AI output complexity
39. As a mobile user, I want the AI panel to open as a full-height bottom sheet, so content isn't squeezed into two columns
40. As a user, I want the AI panel to persist during my session until I close it, so I can switch between content and AI without losing context
41. As a user, I want AI tools to change based on my current context (Project → task breakdown/risk analysis; Client → email drafts/meeting notes; Knowledge → summarize/rewrite)

### Typography and Spacing

42. As a user, I want every heading, body text, caption, and label to follow a consistent type scale, so the interface feels polished and intentional
43. As a user, I want consistent vertical rhythm across every page, so content feels organized and easy to scan
44. As a developer, I want semantic text roles (Primary, Secondary, Tertiary, Disabled, Inverse) instead of hardcoded opacity values, so text hierarchy is maintainable
45. As a developer, I want spacing to come from design tokens, so I never have to choose arbitrary padding or margin values

### Motion and Animation

46. As a user, I want page transitions to feel smooth and intentional, so navigation feels seamless
47. As a user, I want hover, press, and focus states on every interactive element, so the interface feels responsive
48. As a user, I want AI interactions to have a distinct motion language (thinking, streaming, generation), so AI feels alive and active
49. As a user, I want hero sections and onboarding to have richer animations that create delight, but only in those contexts
50. As a user with reduced motion preferences, I want all animations to respect `prefers-reduced-motion`, so the app is comfortable to use

### Color System

51. As a developer, I want zero hardcoded colors anywhere in the codebase — every color must come from CSS variables or semantic tokens
52. As a developer, I want brand colors to come from primary/secondary/accent tokens only
53. As a developer, I want status colors (success, warning, info, destructive) to come from semantic tokens
54. As a developer, I want gradients to come from gradient tokens (gradient-brand, gradient-surface, etc.)
55. As a developer, I want chart colors to come from Chart-1 through Chart-8 tokens

### Responsive Design

56. As a mobile user (<768px), I want single-column layouts, bottom sheets, touch-friendly controls, and minimal UI chrome
57. As a tablet user (768-1024px), I want two-column layouts where appropriate, collapsible panels, and better use of horizontal space
58. As a desktop user (>1024px), I want persistent navigation, multi-column layouts, AI panels, keyboard shortcuts, and information density
59. As a developer, I want each component to define its own responsive behavior, so responsiveness is built-in rather than bolted on

### Loading and Empty States

60. As a user, I want skeleton screens on initial page loads that match the final layout, so I never see layout shifts
61. As a user, I want existing content to stay visible during data refreshes, with subtle shimmer or inline indicators
62. As a user, I want AI operations to show streaming responses, thinking indicators, and progress steps, so I understand what AI is doing
63. As a user, I want contextual empty states with illustrations, clear copy, and CTAs, so I always know what to do next
64. As a new user, I want rich onboarding empty states that educate and guide, so I can get started quickly
65. As a power user, I want AI to proactively suggest next actions instead of showing "Nothing here"

### Accessibility

66. As a user, I want skip-to-content links on every page, so I can bypass navigation with a keyboard
67. As a user, I want `aria-current="page"` on the active navigation item, so screen readers can announce my location
68. As a user, I want visible focus indicators on every interactive element, so keyboard navigation is clear
69. As a user, I want focus to be trapped inside dialogs and restored after closing, so keyboard navigation is predictable
70. As a user, I want AI streaming responses to be announced via live regions, so screen reader users can follow AI output
71. As a developer, I want every component to document its keyboard behavior, ARIA implementation, and reduced motion behavior before being merged into the design system

### Collapsed Sidebar

72. As a user, I want the collapsed sidebar to show nav icons with rich tooltips including keyboard shortcuts
73. As a user, I want Quick Actions to become a single "+" icon that opens a compact popover with all creation options
74. As a user, I want recent projects to appear as avatars or colored dots with hover tooltips in the collapsed sidebar
75. As a user, I want AI badges and notifications to remain visible in collapsed mode

### Application Shell

76. As a developer, I want a standardized sidebar component that supports both expanded and collapsed modes with all features
77. As a developer, I want a top navigation component with four zones (Context, Global Actions, Contextual Actions, Workspace Controls)
78. As a developer, I want a command palette that understands natural language and searches across all workspace entities
79. As a developer, I want notification system infrastructure in the top nav for future AI job status and alerts

### Premium Quality

80. As a user, I want every screen to feel intentionally designed — consistent spacing, clean typography, balanced whitespace, and visual rhythm
81. As a user, I want every interaction to feel responsive — near-instant feedback, smooth transitions, and predictable results
82. As a user, I want information density that maximizes usefulness without clutter — the most important information first, secondary content collapsed until needed
83. As a user, I want the app to feel like Linear, Vercel, or Raycast — not like an admin dashboard or CRUD template

## Implementation Decisions

### Design Token Architecture

- All tokens defined as CSS custom properties in `globals.css` using OKLCH color space
- Tokens organized into categories: color, typography, spacing, elevation, motion, gradient, chart
- Tokens must work in both light and dark themes via `.dark` class selector
- Tailwind v4 `@theme inline` block maps CSS variables to Tailwind utilities

### Typography Scale

- Display: `text-5xl font-bold tracking-tight` (marketing heroes, onboarding)
- H1: `text-3xl font-semibold tracking-tight` (page titles)
- H2: `text-2xl font-semibold tracking-tight` (section titles)
- H3: `text-xl font-semibold` (card/panel titles)
- Body: `text-base font-normal` (default content)
- Body Small: `text-sm font-normal` (supporting content)
- Caption: `text-xs font-normal text-muted-foreground` (metadata, timestamps)
- Label: `text-sm font-medium` (forms, UI controls)

### Spacing Scale

- 4, 8, 12, 16, 24, 32, 48, 64px mapped to CSS custom properties
- Tailwind utilities reference these tokens
- Card padding, section gaps, form spacing, list spacing all derive from this scale

### Elevation System

- Level 0 (Flat): No shadow — inline elements, badges
- Level 1 (Subtle): `shadow-sm shadow-black/5` — default cards, inputs
- Level 2 (Default): `shadow-md shadow-black/10` — elevated cards, dropdowns
- Level 3 (Elevated): `shadow-lg shadow-black/15` — glass cards, AI panels
- Level 4 (Overlay): `shadow-xl shadow-black/20` — modals, dialogs, command palette

### Card Mapping to Hierarchy

- Primary Card → Card variant `default` (bg-card, shadow-sm, ring)
- Elevated/Glass Card → Card variant `glass` (backdrop-blur, glass background) or `gradient` (hero sections)
- Minimal/Bordered Card → Card variant `bordered` (border-2, no shadow)

### Top Navigation Zone System

- Zone 1 (Left): Breadcrumbs + page title
- Zone 2 (Center): AI-powered universal search / command palette trigger
- Zone 3 (Right): Contextual actions (change per page)
- Zone 4 (Far Right): Notifications, theme toggle, help, user menu

### Mobile Navigation Architecture

- Bottom tab bar: fixed bottom, 4-5 primary modules with icons + labels
- FAB: floating action button, speed-dial or bottom sheet on tap
- Hamburger/sheet: secondary modules only
- AI panel: full-height bottom sheet on mobile

### AI Motion Categories

- Thinking: subtle pulse or dot animation
- Streaming: text appear animation with cursor
- Generation: progress indicator with steps
- Suggestion: slide-in card with fade

### Testing Approach

- Visual regression tests for card variants and token consistency
- Accessibility audits using axe-core for every component
- Responsive tests at 3 breakpoints (375px, 768px, 1024px)
- Keyboard navigation tests for sidebar, top nav, dialogs
- Token usage linting — no hardcoded colors/spacing allowed

## Testing Decisions

- Test external behavior (rendering, interaction, accessibility) not implementation details
- Use existing vitest + React Testing Library patterns from `tests/` directory
- Accessibility testing via `@axe-core/react` or manual audits
- Visual regression via screenshot comparison (future)
- Lint rule to enforce token usage (no hardcoded colors)

## Out of Scope

- Storybook setup (can be added later as a documentation layer)
- New feature pages (Dashboard redesign, Settings redesign) — this spec covers the design system foundations and component standardization only
- Backend changes — purely frontend/UI work
- Performance optimization beyond animation (code splitting, lazy loading)
- Multi-language / i18n support
- New AI workflows — existing AI actions are out of scope

## Further Notes

- The foundation is strong: OKLCH colors, CVA variants, Framer Motion, dark mode, and a clear component decomposition. The gaps are formalization of tokens, consistency enforcement, and premium interaction quality.
- Every phase must update documentation alongside implementation.
- New patterns must be added to the design system before being used in application code.
- The benchmark is Linear, Vercel, Raycast, Stripe, Arc, and Apple — not other agency management tools.
- This is a foundation-first approach: tokens → components → shell → pages → polish.
