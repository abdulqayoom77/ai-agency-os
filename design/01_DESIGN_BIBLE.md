# 01 — Design Bible

Version: 4.0
Last Updated: 2026-07-12
Status: Active

---

The visual language of AI Agency OS. Every design decision lives here. This document is the immutable foundation that all components, pages, and interactions are built upon.

---

## Product Philosophy

AI Agency OS is a premium SaaS workspace for running an AI-powered creative agency. It is not a project management tool. It is not a CRM. It is an **operating system** — a calm, intelligent surface that unifies clients, projects, tasks, revenue, and AI into a single premium experience.

The product must feel like it was designed by the team behind Linear, Stripe, and Vercel — not assembled from templates.

## Brand Personality

| Attribute | Expression |
|-----------|-----------|
| **Calm** | Minimal visual noise. Lots of whitespace. Never overwhelming. |
| **Confident** | Bold typography for data. Clear hierarchy. No ambiguity. |
| **Intelligent** | AI is woven into the fabric, not bolted on as a feature. |
| **Premium** | Every pixel earns its place. Nothing feels stock or templated. |
| **Focused** | Every screen has one clear purpose. No competing focal points. |

## Design Principles

1. **Clarity over cleverness.** A label that explains itself beats a clever icon that doesn't.
2. **Whitespace is a feature.** Space creates hierarchy, focus, and calm. Use it aggressively.
3. **One primary action per screen.** Every page has a single dominant CTA. Everything else is supporting.
4. **Data deserves beauty.** Numbers, charts, and metrics are the product's hero content. Make them sing.
5. **Consistency compounds.** The same pattern used 100 times builds trust. Break patterns deliberately and rarely.
6. **Dark mode is not an afterthought.** It is designed first, not bolted onto a light theme.
7. **Motion serves function.** Every animation communicates something. Decoration is noise.
8. **Details compound.** A 1px border, a 2px radius difference, a 50ms timing change — these micro-decisions separate good from great.

## Premium SaaS Goals

The UI must achieve the quality bar set by:

| Product | What to borrow |
|---------|---------------|
| **Linear** | Keyboard-first density. Sidebar patterns. Status indicators. Smooth animations. |
| **Stripe** | Data presentation. Dashboard clarity. Revenue visualizations. |
| **Vercel** | Surface treatment. Elevation. Backdrop blur. Minimal borders. |
| **Arc** | Space between elements. Information hierarchy. Tab patterns. |
| **Raycast** | Command palette. Search UX. Keyboard hints. |
| **Notion** | Content-first layouts. Table patterns. Filter/sort UX. |
| **Apple** | Typography scale. Icon weight. Motion timing. |

## Visual Hierarchy

Every screen follows a strict visual hierarchy:

`
Level 1: Page Title          -> text-2xl (24px), font-semibold, tracking-tight
Level 2: Section Headers     -> text-sm (14px), font-semibold, text-foreground
Level 3: Card Titles         -> text-sm (14px), font-semibold, text-foreground
Level 4: Body Content        -> text-sm (14px), text-foreground
Level 5: Labels / Metadata   -> text-xs (12px), text-muted-foreground
Level 6: Fine Print          -> text-[11px], text-muted-foreground
`

**Rule:** No more than 3 hierarchy levels visible simultaneously in any viewport.

## Typography

### Font Stack

The system uses Geist (imported via next/font/google) with the Tailwind CSS font stack as fallback.

### Type Scale

| Token | Size | Weight | Letter-Spacing | Use |
|-------|------|--------|---------------|-----|
| Page Title | text-2xl (24px) | font-semibold (600) | tracking-tight (-0.025em) | Page headings |
| Card Heading | text-lg (18px) | font-semibold (600) | tracking-tight (-0.025em) | Modal titles |
| Subsection | text-sm (14px) | font-semibold (600) | tracking-tight (-0.01em) | Section headers, card titles |
| Body | text-sm (14px) | font-medium (500) | default | Primary content, table data |
| Body Regular | text-sm (14px) | font-normal (400) | default | Descriptions, paragraph text |
| Label | text-xs (12px) | font-medium (500) | default | Input labels, metric labels |
| Caption | text-xs (12px) | font-normal (400) | default | Metadata, timestamps |
| Fine Print | text-[11px] | font-medium (500) | default | Subtask counts, secondary meta |
| Micro | text-[10px] | font-semibold (600) | tracking-wider (0.05em) | Priority labels, section labels |
| Section Label | text-[10px] | font-semibold (600) | tracking-[0.08em] | Sidebar group labels |
| Data Large | text-3xl (30px) | font-semibold (600) | tracking-tight (-0.025em) | Hero metric values |
| Data Medium | text-2xl (24px) | font-semibold (600) | tracking-tight (-0.025em) | KPI values |
| Data Small | text-lg (18px) | font-semibold (600) | tracking-tight (-0.025em) | Inline metric values |

### Rules

- **Headings:** Always tracking-tight or tighter. Never loose. Tight tracking = confidence.
- **Body:** Always text-sm (14px). Never text-base (16px) for body content in the app shell.
- **Monospace:** Use font-mono for revenue, counts, percentages, and code references.
- **Never use:** text-lg for body copy. text-xl and above only for hero data or modal titles.
- **Line height:** Let Tailwind defaults apply. Do not override unless for a specific component.
- **Weight hierarchy:** font-semibold for headings, font-medium for body, font-normal for descriptions.

## Color Palette

### Brand Colors

| Name | Light | Dark | Usage |
|------|-------|------|-------|
| Primary | #5046e5 | #7c6cf0 | CTAs, links, active states, focus rings |
| Gradient Start | #5046e5 | — | Hero cards, brand panels |
| Gradient Mid | #6366f1 | — | Hero cards, brand panels |
| Gradient End | #7c3aed | — | Hero cards, brand panels |

### Semantic Colors

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| --background | #f8f9fb | #0a0a0b | Page background |
| --foreground | #0c0c0d | #ededef | Primary text |
| --card | #ffffff | #141416 | Card/surface background |
| --card-foreground | #0c0c0d | #ededef | Card text |
| --muted | #f1f3f5 | #1e1e22 | Subdued backgrounds, inputs |
| --muted-foreground | #6b7280 | #8b8b93 | Secondary text, labels |
| --border | #e5e7eb | rgba(255,255,255,0.06) | Dividers, card borders |
| --primary | #5046e5 | #7c6cf0 | Interactive elements |
| --primary-foreground | #ffffff | #0a0a0b | Text on primary |
| --destructive | #e53e3e | #f87171 | Errors, destructive actions |
| --success | #16a34a | #4ade80 | Positive states |
| --warning | #d97706 | #fbbf24 | Caution states |
| --info | #3b82f6 | #60a5fa | Informational states |

### Surface System

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| --surface | #ffffff | #141416 | Base surface |
| --surface-elevated | #ffffff | #1a1a1e | Elevated cards, dropdowns |
| --surface-overlay | #ffffff | #222226 | Modals, overlays |

### Sidebar Colors

| Token | Light | Dark |
|-------|-------|------|
| --sidebar | #ffffff | #0e0e10 |
| --sidebar-foreground | #0c0c0d | #ededef |
| --sidebar-border | #e5e7eb | rgba(255,255,255,0.06) |
| --sidebar-accent | #f1f3f5 | rgba(255,255,255,0.04) |
| --sidebar-accent-active | rgba(80,70,229,0.08) | rgba(124,108,240,0.12) |

### Accent Colors (Status/Semantic)

| Color | Light | Dark | Usage |
|-------|-------|------|-------|
| Blue | text-blue-500 | text-blue-500 | Info, in-progress, links |
| Violet | text-violet-500 | text-violet-500 | AI features, brand accent |
| Emerald | text-emerald-500 | text-emerald-500 | Success, completed, online |
| Amber | text-amber-500 | text-amber-500 | Warning, review, attention |
| Rose | text-rose-500 | text-rose-500 | Destructive, urgent, overdue |
| Zinc | text-zinc-400 | text-zinc-400 | Neutral, planning, low priority |

### Gradient Patterns

| Pattern | Class | Usage |
|---------|-------|-------|
| Brand Hero | bg-gradient-to-br from-[#5046e5] via-[#6366f1] to-[#7c3aed] | Revenue card, auth panels |
| Logo | bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] | Sidebar logo icon |
| User Avatar | bg-gradient-to-br from-violet-500 to-indigo-600 | Profile avatars |
| Client Avatars | bg-gradient-to-br {client.color} | Client initials badges |
| Sidebar Active | bg-gradient-to-r from-primary/8 to-transparent | Active nav item background |

## Elevation & Shadows

| Level | Class | Usage |
|-------|-------|-------|
| Flat | ring-1 ring-foreground/10 | Default card state (subtle ring border) |
| Low | ring-1 ring-foreground/10 shadow-sm | Cards with slight shadow |
| Medium | shadow-md | Hover state on cards |
| High | shadow-lg | Modals, dropdowns |
| Hero | shadow-2xl shadow-primary/25 | Revenue hero card, brand panels |
| Glass | backdrop-blur-xl | TopNav, overlays |

**Dark mode rule:** In dark mode, borders use rgba(255,255,255,0.06) instead of solid colors. Shadows are less visible — rely on background contrast (--card vs --background) for elevation.

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| --radius | 0.625rem (10px) | Default radius for most elements |
| --radius-sm | 0.375rem (6px) | Small elements |
| --radius-md | 0.5rem (8px) | Buttons, inputs, badges |
| --radius-lg | 0.625rem (10px) | Cards, standard elements |
| --radius-xl | 0.875rem (14px) | Dialogs, side panel |
| --radius-2xl | 1.125rem (18px) | Auth success icons, hero cards |
| rounded-full | 50% | Avatars, status dots, notification badges |

## Iconography

### Library

All icons come from **lucide-react** (v1.16). No other icon library.

### Icon Sizes

| Size | Class | Usage |
|------|-------|-------|
| 14px | h-3.5 w-3.5 | Inline icons in buttons (with text) |
| 16px | h-4 w-4 | Default icon size in tables, list items |
| 18px | h-[18px] w-[18px] | Sidebar navigation items |
| 20px | h-5 w-5 | Modal logo, auth brand icon |
| 24px | h-6 w-6 | Hero card icons, section icons |

### Icon Stroke Width

| Stroke | Value | Usage |
|--------|-------|-------|
| Normal | strokeWidth={1.75} | Default for most icons |
| Bold | strokeWidth={2} or {2.5} | Logo sparkles, active icons |
| Light | strokeWidth={1.5} | Subtle/secondary icons |

### Rules

- Icons always pair with text labels in navigation and actions.
- Standalone icons (header buttons) always have aria-label or visible tooltip context.
- Icon-only buttons use h-8 w-8 or h-10 w-10 minimum touch target.
- Color: Icons in navigation inherit text-muted-foreground, become text-foreground on hover/active.

## Grid & Layout

### App Shell Layout

`
+----------+---------------------------------------------+
|          |  TopNav (h-14, sticky, backdrop-blur)        |
| Sidebar  +---------------------------------------------+
| (256px)  |                                             |
| or       |  Main Content (overflow-auto)                |
| (64px)   |  max-w-[1400px]                              |
| collapsed|  p-6 md:p-8                                  |
|          |                                             |
+----------+---------------------------------------------+
`

### Content Widths

| Context | Max Width | Padding |
|---------|-----------|---------|
| Dashboard content | max-w-[1400px] | p-6 md:p-8 |
| Clients content | max-w-[1400px] | p-6 md:p-8 |
| Projects content | max-w-[1400px] | p-6 md:p-8 |
| Tasks content | max-w-[1400px] | p-6 md:p-8 |
| Auth pages | Full viewport | p-8 (32px) on form side |

### Grid Systems

| Page | Grid | Breakpoint |
|------|------|-----------|
| Dashboard hero row | grid-cols-1 lg:grid-cols-5 (3:2 split) | 1024px |
| Dashboard KPI row | grid-cols-2 lg:grid-cols-4 | 1024px |
| Dashboard content row | grid-cols-1 lg:grid-cols-5 (3:2 split) | 1024px |
| Projects cards | grid-cols-1 md:grid-cols-2 | 768px |
| Tasks kanban | grid-cols-1 md:grid-cols-2 lg:grid-cols-4 | 768px / 1024px |
| Auth split | lg:w-1/2 (left) + flex-1 (right) | 1024px |

## Spacing

### Spacing Scale

| Value | Tailwind | Usage |
|-------|----------|-------|
| 2px | gap-0.5 | Tight inline gaps |
| 4px | gap-1, p-1 | Compact inline gaps |
| 6px | gap-1.5 | Filter button gaps |
| 8px | gap-2, space-y-2 | Standard inline gaps |
| 10px | gap-2.5 | Between related elements |
| 12px | gap-3, space-y-3 | Card internal spacing |
| 16px | gap-4, p-4, space-y-4 | Card padding, modal body |
| 20px | gap-5, space-y-5 | Section gaps within cards |
| 24px | gap-6, p-6, space-y-6 | **Primary section spacing** |
| 32px | p-8 | Page-level padding |

### Rules

- **Page sections** always use space-y-6 (24px vertical rhythm).
- **Card internal padding** is p-6 (24px) or p-5 (20px) for compact cards.
- **Inline element gaps** are gap-2 (8px) or gap-3 (12px).
- **Never use space-y-8 (32px)** for section gaps — it creates too much visual separation. Use space-y-6.

### White Space Philosophy

White space is not wasted space. It is:

- **Hierarchy** — More space = more importance
- **Breathing room** — Prevents cognitive overload
- **Grouping** — Related items are closer; unrelated items are further apart
- **Rhythm** — Consistent spacing creates a predictable visual cadence

When in doubt, add more space. Never compress to fit.

## Dark Mode Philosophy

Dark mode is not "light mode with inverted colors." It is a deliberately designed experience.

### Principles

1. **Background:** Near-black (#0a0a0b), not pure black. Reduces eye strain.
2. **Surfaces:** Layer with subtle brightness (#141416 -> #1a1a1e -> #222226).
3. **Borders:** Use rgba(255,255,255,0.06) — barely visible, just enough for separation.
4. **Primary:** Lighter in dark mode (#7c6cf0 vs #5046e5) for better contrast.
5. **Shadows:** De-emphasized. Surface contrast does the work.
6. **Vibrant colors:** Slightly muted compared to light mode. Never neon.
7. **Brand gradient:** Always visible in both modes — it is the brand anchor.

### Toggle

Dark mode is toggled via the Sun/Moon icon in the TopNav. The toggle applies the .dark class to html. System preference is not auto-detected — the user controls it explicitly.

## Accessibility

### Minimum Requirements

- **Color contrast:** WCAG AA for all text (4.5:1 for body, 3:1 for large text).
- **Focus rings:** Every interactive element has a visible focus ring: focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2.
- **Touch targets:** Minimum 32px x 32px for all interactive elements.
- **Semantic HTML:** Use nav, main, header, aside, button correctly.
- **ARIA labels:** Icon-only buttons must have aria-label or associated text.
- **Screen reader text:** Use sr-only class for visually hidden but semantically important content.
- **Keyboard navigation:** All interactive elements must be reachable via Tab. Modals trap focus.

### What We Do NOT Do (Yet)

- No skip-to-content link (not implemented in prototype).
- No ARIA live regions for dynamic content.

## Responsive Philosophy

### Breakpoints

| Name | Width | Behavior |
|------|-------|----------|
| Mobile | < 768px | Single column, sidebar collapses or hides |
| Tablet | 768px - 1024px | 2-column grids, sidebar collapses |
| Desktop | > 1024px | Full layout, 3-4 column grids |

### Rules

1. **Mobile-first.** Design for the smallest screen, then expand.
2. **Sidebar collapses** at the toggle button (manual, not automatic).
3. **Tables** scroll horizontally on mobile (overflow-x-auto).
4. **Auth pages** hide the left brand panel on mobile; show mobile logo.
5. **Never hide critical content** behind breakpoints. If it matters on desktop, it matters on mobile.

## Information Density

The UI balances two competing needs:

- **Dashboard:** Varied density. Dominant revenue card (generous padding), compact KPI cards (tighter), activity feed (moderate). Visual hierarchy through size variation.
- **Lists/Tables:** Higher density. Compact rows. More data per viewport.
- **Kanban:** Medium density. Cards have clear borders and spacing.
- **Auth:** Low density. Maximum whitespace. Focused form experience.

### Dashboard Layout Rules

- Revenue card takes 60% width (col-span-3 of 5). It is the DOMINANT element.
- KPI cards are compact (p-4). They are SECONDARY to revenue.
- Activity and deadlines share a 3:2 split. Activity is wider.
- AI "Needs Attention" card sits beside revenue, not below it.
- Greeting section is full-width, above the grid. It sets the tone.
- Every card type has a DISTINCT visual treatment. No two cards look identical.
- Use color-coded alerts (amber, rose, primary) for instant recognition.
- Use urgency coding (red/amber/gray) for deadlines.

### Rules

- Never pack more than 4 metric cards in a row.
- Never show more than 5-7 list items without "View all" or pagination.
- Table rows: py-3 or py-4 minimum. Never cramped.
- Kanban columns: Minimum 200px width on desktop.
- Dashboard cards must have VARIED sizes. Never all identical rectangles.

## AI-First UX Principles

AI is not a separate page. It is woven into the experience:

1. **Dashboard "Needs Attention" card:** Actionable AI insights with color-coded alerts. Sits beside the revenue card at equal visual weight.
2. **AI Sort button** on Tasks page: One-click intelligent task prioritization.
3. **AI-generated content** uses Sparkles icon consistently.
4. **AI suggestions** appear in context (dashboard cards, task cards), not in a separate AI chat.

### Rules for AI Features

- AI features always use the Sparkles icon from lucide-react.
- AI "Needs Attention" items use color coding: amber (clients), rose (budgets), primary (scheduling).
- AI actions are always opt-in, never automatic.
- AI confidence is never shown as a percentage to the user.
- AI insights must be ACTIONABLE, not decorative. "3 clients need contact" > "AI suggests reviewing clients".

## Do's and Don'ts

### Do

- Use existing components from components/ui/ before creating new ones.
- Follow the type scale exactly — do not invent new sizes.
- Use space-y-8 for vertical section spacing on dashboard pages.
- Use max-w-[1400px] for all content areas.
- Use p-6 md:p-8 for page-level padding.
- Use gradient avatars for all user/client/project initials.
- Use font-mono for all numeric data (revenue, counts, percentages).
- Animate entrances with the shared pageContainerVariants and pageItemVariants.
- Use ring-1 ring-border/50 as the default card pattern.
- Use h-9 for default buttons, h-10 for larger CTAs.
- Create VARIED card sizes for visual hierarchy. Never all identical rectangles.
- Use color-coded alerts for instant recognition (amber, rose, primary).
- Use urgency coding for deadlines (red/amber/gray).

### Don't

- Don't use text-base (16px) for body content in the app shell.
- Don't use text-xl or larger except for hero data or modal titles.
- Don't use space-y-6 for dashboard section spacing — use space-y-8.
- Don't use solid black borders in dark mode — use rgba(255,255,255,0.06).
- Don't use box shadows as the primary elevation method in dark mode.
- Don't create new animation variants — use the shared ones from lib/animations.ts.
- Don't add transition-all to containers or layouts — only to individual interactive elements.
- Don't use emojis in the UI.
- Don't use placeholder images — use gradient avatar circles.
- Don't mix icon libraries — lucide-react only.
- Don't use rounded-full for cards, buttons, or inputs — only for avatars and status dots.
- Don't make all dashboard cards the same size. Use visual hierarchy through size variation.
- Don't use decorative AI insights. Make them actionable with specific next steps.

## Future Design Rules

When extending this design system:

1. **New colors** must be added as CSS custom properties in globals.css, not as hardcoded Tailwind classes.
2. **New components** must use class-variance-authority for variants and follow existing styling conventions.
3. **New animations** must be added to lib/animations.ts, not duplicated inline.
4. **New pages** must follow the AppLayout shell pattern (sidebar + top-nav + content).
5. **New status colors** must use the existing accent palette (blue, violet, emerald, amber, rose, zinc).
6. **New surface levels** must use the existing surface token system.
7. **New typography** must fit within the existing type scale. No new sizes without approval.
