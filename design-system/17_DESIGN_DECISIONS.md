# 17 — Design Decisions

Key architectural and design decisions made during AI Agency OS development, with rationale and trade-offs.

---

## Decision Log

### D1: Tailwind CSS 4 over CSS Modules

**Decision:** Use Tailwind CSS 4 for all styling.

**Rationale:**
- Rapid prototyping with utility classes
- Consistent design tokens via CSS variables
- No naming conventions to enforce
- Built-in dark mode support
- Small bundle size with purging

**Trade-offs:**
- Verbose JSX with many class strings
- No type safety for class names
- Hard to enforce consistency without discipline

**Alternatives considered:**
- CSS Modules: More structure but slower iteration
- Styled Components: Runtime overhead, SSR complexity
- Vanilla Extract: Type-safe but less ecosystem support

---

### D2: Framer Motion over CSS Animations

**Decision:** Use Framer Motion 12.42 for all animations.

**Rationale:**
- Declarative API matches React model
- Spring physics for natural feel
- `AnimatePresence` for mount/unmount animations
- Layout animations built-in
- Better than CSS for complex sequences

**Trade-offs:**
- ~40KB bundle size
- Runtime JavaScript for animations
- React-only (no vanilla JS)

**Alternatives considered:**
- CSS transitions: Simpler but limited
- React Spring: Similar but less mature
- GSAP: More powerful but heavier and React integration is complex

---

### D3: Static Pages over SPA

**Decision:** Use Next.js static generation for all pages.

**Rationale:**
- Zero JavaScript for page rendering
- Fast initial load
- SEO-friendly (though not critical for SaaS dashboard)
- Simple deployment

**Trade-offs:**
- No server-side data fetching
- Client-side state for interactivity
- All data is hardcoded (prototype limitation)

**Alternatives considered:**
- Server Components: More complex, not needed for prototype
- Client-side routing only: Worse initial load

---

### D4: Parallel Layout Systems

**Decision:** Maintain two layout systems (active and dead code).

**Rationale:**
- Active layout (`components/layout/`) is production-ready
- Dead code (`components/premium-` prefixed) serves as reference
- Preserves design exploration history
- Can be removed when confident in final system

**Trade-offs:**
- Confusion about which to use
- Maintenance burden (though dead code is frozen)
- Larger codebase

**Resolution:** Dead code is clearly marked with `DEAD CODE — DO NOT USE` comments and documented in `DESIGN_TOKENS.md`.

---

### D5: Dark Mode via CSS Variables

**Decision:** Use CSS variables with `.dark` class on `<html>` for theme switching.

**Rationale:**
- Tailwind 4 native support
- No runtime theme computation
- Fast theme switching
- Works with SSR

**Implementation:**
```css
:root {
  --background: 0 0% 100%;
  --foreground: 0 0% 9%;
}
.dark {
  --background: 0 0% 9%;
  --foreground: 0 0% 98%;
}
```

**Trade-offs:**
- Limited to predefined tokens
- Can't dynamically generate colors
- Requires all colors to be in HSL format

---

### D6: Custom UI Components over shadcn/ui

**Decision:** Build custom UI components (`premium-*.tsx`) instead of using shadcn/ui CLI.

**Rationale:**
- Full control over design
- Consistent "Linear-quality" aesthetic
- No dependency on shadcn/ui versioning
- Tailored to our specific design tokens

**Trade-offs:**
- More code to maintain
- No automatic updates from shadcn/ui
- Must manually ensure accessibility

**Note:** The project has `shadcn 4.8` installed but components are custom-built. shadcn/ui primitives may be used as base in production.

---

### D7: Lucide Icons over Custom SVGs

**Decision:** Use Lucide React for all icons.

**Rationale:**
- Consistent 24×24 grid
- Clean, minimal aesthetic
- Excellent tree-shaking
- Wide icon coverage
- Active maintenance

**Trade-offs:**
- Limited customization
- No custom icons without adding SVGs
- Dependency on third-party library

**Custom SVGs considered for:**
- Logo (Sparkles) — but Lucide's Sparkles works well
- Brand icons — not needed in prototype

---

### D8: Spring Physics over Eased Transitions

**Decision:** Use spring physics for all animations.

**Rationale:**
- Natural, organic feel
- No arbitrary duration/easing curves
- Self-correcting (bounces back)
- Industry standard (Linear, Vercel, Arc)

**Standard config:**
```ts
{ type: "spring", stiffness: 400, damping: 30 }
```

**Trade-offs:**
- Less predictable timing
- Can't precisely control duration
- May feel "bouncy" if misconfigured

**Mitigation:** Use `duration` for linear/progressive reveals, springs for everything else.

---

### D9: 1400px Max Width

**Decision:** Constrain content to `max-w-[1400px]`.

**Rationale:**
- Prevents uncomfortably wide content on ultra-wide displays
- Matches industry standard (Linear uses ~1200px, Vercel ~1200px)
- Keeps content readable (optimal line length)
- Consistent experience across screen sizes

**Trade-offs:**
- May waste space on ultra-wide displays
- Centering behavior differs from full-width

**Implementation:** Content is left-aligned within the max-width container, not centered.

---

### D10: 8px Border Radius

**Decision:** Use `rounded-lg` (8px) as the standard border radius.

**Rationale:**
- Modern, clean aesthetic
- Matches Linear, Vercel, Stripe
- Not too round (pill-shaped) or too sharp (boxy)
- Consistent across all components

**Scale:**
- Cards: `rounded-xl` (12px) — slightly more rounded for visual hierarchy
- Buttons/inputs: `rounded-lg` (8px) — standard
- Badges: `rounded-md` (6px) — compact
- Avatars: `rounded-full` — circular

**Trade-offs:**
- Multiple radius values add complexity
- Must be consistent within contexts

---

### D11: 0.7-0.9 Opacity Hover States

**Decision:** Use opacity reduction for hover/active states.

**Rationale:**
- Subtle, professional feel
- Works across all color schemes
- No need to calculate hover colors
- Matches Linear's interaction model

**Implementation:**
```tsx
hover:opacity-90  // Buttons
hover:opacity-70  // Links
active:opacity-80 // Click feedback
```

**Trade-offs:**
- Less visual feedback than color changes
- May be too subtle for some users

**Mitigation:** Combined with `transition-all duration-200` for smooth feedback.

---

### D12: Spring Animations for All Page Transitions

**Decision:** Use `pageContainerVariants` and `pageItemVariants` for all page transitions.

**Rationale:**
- Consistent entrance experience
- Staggered reveal for visual hierarchy
- Professional, polished feel
- Easy to maintain (shared in `lib/animations.ts`)

**Standard pattern:**
```tsx
<motion.main
  variants={pageContainerVariants}
  initial="hidden"
  animate="visible"
  className="p-8 max-w-[1400px] space-y-6"
>
  <motion.div variants={pageItemVariants}>
    {/* Page content */}
  </motion.div>
</motion.main>
```

**Trade-offs:**
- Adds ~100ms to perceived page load
- May feel slow for power users
- Can't be disabled per-page

**Future:** Add `prefers-reduced-motion` support.

---

### D13: No Global State Management

**Decision:** Use React `useState`/`useContext` only, no Redux/Zustand.

**Rationale:**
- Prototype doesn't need complex state
- Simpler codebase
- No additional dependencies
- Next.js App Router handles routing state

**Trade-offs:**
- State doesn't persist across page navigations
- No shared state between pages
- Would need refactoring for production

**Production recommendation:** Add Zustand for global state (auth, theme, notifications).

---

### D14: No API Integration

**Decision:** All data is hardcoded, no API calls.

**Rationale:**
- Prototype focuses on UI/UX
- No backend complexity
- Instant load times
- Deterministic behavior for design review

**Trade-offs:**
- No real data validation
- Can't test error states
- No persistence

**Production requirement:** Add API layer before production launch.

---

### D15: Component Co-location over Feature Folders

**Decision:** Organize by type (`components/ui/`, `components/layout/`) not by feature.

**Rationale:**
- Clear separation of concerns
- Easy to find components
- Standard Next.js convention
- Works well with small teams

**Structure:**
```
components/
  ui/           → Reusable primitives
  layout/       → App shell
  dashboard/    → Dashboard-specific
  clients/      → Client-specific
  projects/     → Project-specific
  tasks/        → Task-specific
  auth/         → Auth-specific
```

**Trade-offs:**
- Feature folders scale better for large teams
- Requires discipline to keep components in right place
- Cross-feature components may be misplaced

**Future:** Consider feature folders if team grows beyond 5 developers.

---

## Design Principles

### 1. Consistency Over Creativity

Every element should look and behave the same way across the app. If a button has a certain style, all buttons of that type should match.

### 2. Subtlety Over Flash

Animations, colors, and effects should enhance, not distract. The content is the hero; the UI is the stage.

### 3. Professionalism Over Playfulness

This is a B2B SaaS tool. The design should feel like Linear, Vercel, or Stripe — not a consumer app.

### 4. Density Over Whitespace

Show as much useful information as possible without feeling cluttered. This is a productivity tool; every pixel should earn its place.

### 5. Progressive Disclosure

Show the essentials first, reveal details on demand. Don't overwhelm users with options upfront.

---

## Future Decisions Pending

| Topic | Options | Status |
|-------|---------|--------|
| State management | Zustand vs Jotai vs Redux Toolkit | Pending |
| API layer | tRPC vs REST vs GraphQL | Pending |
| Auth provider | NextAuth vs Clerk vs Supabase Auth | Pending |
| Database | PostgreSQL vs SQLite | Pending |
| Deployment | Vercel vs Railway vs Fly.io | Pending |
| Testing | Vitest vs Jest | Pending |
| E2E testing | Playwright vs Cypress | Pending |
| Monitoring | Sentry vs LogRocket | Pending |
