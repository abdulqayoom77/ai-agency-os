# Landing Page — Feature Spec

Version: 2.0
Created: 2026-07-13
Status: Planning

---

# Overview

Build a premium, conversion-optimized marketing landing page at `/` for AI Agency OS. The page serves as the public face of the product — replacing the current "coming soon" stub. It must feel like it belongs to the same design system as the dashboard (indigo brand, glassmorphism, Framer Motion animations).

---

# Goals

1. **Convert** — Drive signups (GitHub OAuth or email/password)
2. **Communicate** — Clearly explain what AI Agency OS does in <5 seconds
3. **Delight** — Premium feel that matches the dashboard quality
4. **Perform** — Lighthouse 90+ on all metrics, fully responsive

---

# Route Structure

```
src/app/
  (marketing)/
    layout.tsx          # Marketing layout (no sidebar, no auth)
    page.tsx            # Landing page (/)
  page.tsx              # DELETED — replaced by (marketing)/page.tsx
```

The `(marketing)` route group provides a clean layout shell without affecting the URL. The root `/` remains public (already handled in proxy.ts).

---

# Sections

## 1. Navigation Bar (Sticky)

- Logo (reuse `Logo` component with `href="/"` — safe since landing is public)
- Center nav links (anchor links):
  - Features → `#features`
  - How It Works → `#how-it-works`
  - Pricing → `#pricing`
- Right: "Login" ghost button (→ `/login`) + "Get Started" primary button (→ `/register`)
- Backdrop blur on scroll (like `top-navigation.tsx`: `bg-background/80 backdrop-blur-xl`)
- Mobile: hamburger icon → Sheet (side="right") with nav links + CTAs

## 2. Hero Section (id="hero")

- **Headline:** "The operating system for AI-powered agencies"
- **Subheadline:** "Manage clients, projects, tasks, and AI workflows from one premium workspace."
- **CTAs:** "Get Started Free" (primary, → `/register`) + "View Demo" (secondary, smooth scroll to `#features`)
- **Visual:** CSS-only dashboard mockup (no images) — stacked cards with fake metrics, chart bars, and status dots inside a glassmorphic frame. Subtle floating keyframe animation.
- **Background:** Radial gradient with ambient glow orbs (reuse auth layout pattern)

## 3. Logos / Social Proof Bar

- "Trusted by leading agencies" headline
- 6 text-based placeholder logos (company names in muted typography, opacity-50)
- Flex row with `gap-8`, horizontal scroll on mobile via `overflow-x-auto`

## 4. Features Grid (id="features") — 3-column

Each feature = icon + title + description:

| Icon | Title | Description |
|------|-------|-------------|
| `UsersIcon` | Client Management | Track every client relationship in one place with status, notes, and project history. |
| `FolderKanbanIcon` | Project Tracking | Kanban boards, timelines, and status updates to keep every project on track. |
| `CheckSquareIcon` | Task Management | Prioritize work with smart task boards, assignments, and deadline tracking. |
| `SparklesIcon` | AI Workflows | Automate repetitive tasks with AI-powered workflows and intelligent suggestions. |
| `LayoutDashboardIcon` | Dashboard Analytics | Real-time metrics, revenue tracking, and actionable insights at a glance. |
| `ShieldIcon` | Enterprise Security | SOC 2 ready with encrypted data, SSO, and role-based access control. |

Cards use the `glass` variant with `hover:scale-[1.02]` (consistent with sidebar nav).

## 5. Bento Feature Showcase

A larger, visual showcase section with 2-3 highlighted features:

- **Left column:** CSS-only dashboard mockup (larger version) with label "Dashboard"
- **Right column:** 2 stacked feature cards with icons and descriptions
- Uses `grid grid-cols-1 lg:grid-cols-2 gap-6`

## 6. How It Works (id="how-it-works") — 3 Steps

Horizontal step flow with numbered circles:

1. **Connect** — "Sign up and connect your agency tools in minutes"
2. **Manage** — "Organize clients, projects, and tasks from one dashboard"
3. **Grow** — "Track metrics, automate workflows, and scale with AI"

Each step = number circle + icon + title + description.

## 7. Metrics / Impact Section

Large typography numbers with labels:

- "10,000+" Agencies
- "500K+" Tasks Completed
- "$2M+" Revenue Tracked
- "99.9%" Uptime

Uses `font-mono` for numbers, semantic colors for emphasis.

## 8. Testimonials (3 Cards)

Placeholder testimonials with initials avatar, name, role, quote:

- "AI Agency OS transformed how we manage 50+ client projects." — Sarah Chen, CEO at TechFlow
- "The AI workflows alone save us 10 hours per week." — Marcus Johnson, COO at Digital Edge
- "Finally, a dashboard that doesn't look like it was built in 2015." — Priya Patel, Founder at Creative Labs

Cards use `elevated` variant with subtle border.

## 9. Pricing Section (id="pricing") — 3 Tiers

| Tier | Price | Features |
|------|-------|----------|
| Starter | $29/mo | 5 clients, 10 projects, basic analytics |
| Professional | $79/mo | Unlimited clients/projects, AI workflows, priority support |
| Enterprise | Custom | SSO, dedicated support, custom integrations, SLA |

Cards: Starter (default), Professional (gradient, "Most Popular" badge), Enterprise (elevated).

## 10. FAQ Section (id="faq")

Accordion with 6 questions (built as new shared `Accordion` component):

- What is AI Agency OS?
- How does the AI workflow feature work?
- Can I import data from other tools?
- Is there a free trial?
- What kind of support do you offer?
- Is my data secure?

## 11. Final CTA Section

- Full-width gradient background (brand gradient)
- Headline: "Ready to transform your agency?"
- Subheadline: "Join thousands of agencies already using AI Agency OS."
- CTA: "Get Started Free" button (white on gradient)

## 12. Footer

- Logo + tagline
- 4-column link grid: Product, Resources, Company, Legal
- Social icons (Twitter, GitHub, LinkedIn)
- Copyright: "© 2026 AI Agency OS. All rights reserved."

---

# Components to Create

All under `src/components/landing/`:

```
components/landing/
  landing-navbar.tsx         # Sticky nav + mobile menu (Sheet) in one file
  hero-section.tsx           # Hero with CSS mockup
  logo-bar.tsx               # Social proof text logos
  features-grid.tsx          # 6-card feature grid
  bento-showcase.tsx         # Visual feature showcase
  how-it-works.tsx           # 3-step flow
  metrics-section.tsx        # Big number stats
  testimonials-section.tsx   # 3 testimonial cards
  pricing-section.tsx        # 3-tier pricing
  faq-section.tsx            # Accordion FAQ
  final-cta.tsx              # Bottom CTA banner + footer
```

**11 components** (down from 14 — merged navbar+mobile-menu, merged CTA+footer).

---

# Shared Component to Create

```
components/ui/accordion.tsx   # New Accordion component using @base-ui/react/collapsible
```

Reusable for FAQ and future features.

---

# Files to Modify

| File | Change |
|------|--------|
| `src/app/page.tsx` | Delete — replaced by `(marketing)/page.tsx` |
| `src/app/(marketing)/layout.tsx` | New marketing layout (no sidebar, no auth) |
| `src/app/(marketing)/page.tsx` | Landing page assembly |
| `src/app/globals.css` | Add `scroll-behavior: smooth` |
| `src/config/site.ts` | Add social links, OG image path |
| `src/app/not-found.tsx` | Link to `/` instead of `/dashboard` |
| `src/components/layout/logo.tsx` | Add `href` prop (default `"/"`) — sidebar passes `"/dashboard"` |

---

# Design Tokens to Reuse

- Brand gradient: `from-[#5046e5] via-[#6366f1] to-[#7c3aed]`
- Glassmorphism: `bg-sidebar/80 backdrop-blur-xl border border-sidebar-border/50`
- Card variants: `glass` for features, `elevated` for testimonials, `gradient` for pricing highlight
- Animation variants from `lib/animations.ts`: `pageContainerVariants`, `pageItemVariants`, `fadeIn`, `slideUp`
- Hover scale: `hover:scale-[1.02]` (nav items, feature cards)
- Radial glow: `bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))]`

---

# Anchor Link Mapping

| Nav Label | Section ID | Component |
|-----------|-----------|-----------|
| Features | `#features` | `features-grid.tsx` |
| How It Works | `#how-it-works` | `how-it-works.tsx` |
| Pricing | `#pricing` | `pricing-section.tsx` |

Smooth scrolling enabled via `scroll-behavior: smooth` in `globals.css`.

---

# Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| Mobile (< 640px) | Single column, stacked sections, hamburger nav (Sheet) |
| Tablet (640-1024px) | 2-column grids, visible nav |
| Desktop (> 1024px) | Full layout, 3-column grids, sticky nav |

---

# Animation Strategy

- Hero text: `slideUp` + `fadeIn` on load (staggered)
- Hero mockup: `scaleIn` with CSS `@keyframes` floating loop
- Feature cards: Framer Motion `whileInView` + `slideUp` (staggered by 100ms)
- Metrics numbers: `whileInView` + `fadeIn`
- Pricing cards: `whileInView` + `slideUp` (staggered)
- All animations respect `prefers-reduced-motion` via AnimationsProvider

---

# SEO / Metadata

```ts
export const metadata: Metadata = {
  title: "AI Agency OS — The Operating System for AI-Powered Agencies",
  description: "Manage clients, projects, tasks, and AI workflows from one premium workspace. Built for modern agencies.",
  openGraph: {
    title: "AI Agency OS",
    description: "The operating system for AI-powered agencies.",
    url: "https://aiagencyos.com",
    siteName: "AI Agency OS",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
}
```

---

# Acceptance Criteria

- [ ] Landing page renders at `/` with no auth required
- [ ] All 12 sections present and responsive
- [ ] Sticky nav with blur on scroll
- [ ] Mobile hamburger menu (Sheet) works
- [ ] Anchor nav links scroll to correct sections
- [ ] CTA buttons link to `/register`
- [ ] "Login" button links to `/login`
- [ ] Logo in sidebar links to `/dashboard` (not `/`)
- [ ] All animations respect reduced-motion
- [ ] Lighthouse Performance > 90
- [ ] Lighthouse Accessibility > 90
- [ ] Lighthouse SEO > 90
- [ ] No console errors
- [ ] Build passes (`npx next build`)
- [ ] Lint passes (`npm run lint`)
- [ ] Dark mode fully supported

---

# Implementation Order

1. Add `scroll-behavior: smooth` to globals.css
2. Add `href` prop to Logo component, update sidebar to pass `/dashboard`
3. Create `(marketing)` route group + layout
4. Create shared `Accordion` component (`ui/accordion.tsx`)
5. Build `landing-navbar.tsx` (with mobile Sheet menu)
6. Build `hero-section.tsx` (CSS mockup)
7. Build `logo-bar.tsx`
8. Build `features-grid.tsx`
9. Build `bento-showcase.tsx`
10. Build `how-it-works.tsx`
11. Build `metrics-section.tsx`
12. Build `testimonials-section.tsx`
13. Build `pricing-section.tsx`
14. Build `faq-section.tsx`
15. Build `final-cta.tsx` (CTA + footer)
16. Assemble all sections in `(marketing)/page.tsx`
17. SEO metadata + OG image placeholder
18. Responsive QA + animation polish
19. Lighthouse audit + fixes
