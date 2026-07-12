# AI Agency OS — Design Documentation

This is the single source of truth for the AI Agency OS design system. Every design decision, component specification, page blueprint, animation rule, and development workflow rule is documented here. This documentation is generated directly from the implemented prototype.

## Purpose

This folder exists so that:

- **Developers** can build new features without guessing design decisions
- **AI coding agents** can implement UI that is visually consistent with the prototype
- **Designers** can review and extend the system with confidence
- **New team members** can onboard to the visual language in under an hour

## How to Use This Folder

Read the documents **in order**. Each builds on the previous.

| Order | Document | Purpose |
|-------|----------|---------|
| 1 | [Design Bible](01_DESIGN_BIBLE.md) | The visual language — philosophy, colors, typography, spacing, dark mode, accessibility |
| 2 | [Component System](02_COMPONENT_SYSTEM.md) | Every reusable component — variants, states, sizes, when to use, when not to |
| 3 | [Development Workflow](03_DEVELOPMENT_WORKFLOW.md) | How to build new UI — process, rules, conventions for developers and AI agents |
| 4 | [Page Blueprints](04_PAGE_BLUEPRINTS.md) | Every page — layout, sections, components, interactions, responsive behavior |
| 5 | [Animations & Motion](05_ANIMATIONS_AND_MOTION.md) | The complete motion system — timings, easings, when to animate, when not to |
| 6 | [QA Checklist](06_QA_CHECKLIST.md) | Pre-merge checklist — what must be verified before any UI ships |
| 7 | [UI Inventory](07_UI_INVENTORY.md) | Complete inventory of every UI element in the prototype |
| 8 | [Feature Roadmap](08_FEATURE_ROADMAP.md) | What's built, what's pending, what's planned |
| 9 | [Design Tokens](09_DESIGN_TOKENS.md) | Complete token reference with values, usage, and cross-references |
| 10 | [Content Guidelines](10_CONTENT_GUIDELINES.md) | Voice, tone, naming conventions, and copy standards |
| 11 | [Accessibility Guidelines](11_ACCESSIBILITY_GUIDELINES.md) | WCAG compliance, keyboard nav, screen reader support |
| 12 | [Responsive Guidelines](12_RESPONSIVE_GUIDELINES.md) | Breakpoint behavior for every component and layout |
| 13 | [Iconography](13_ICONOGRAPHY.md) | Icon usage rules, sizing, colors, and inventory |
| 14 | [Data Visualization](14_DATA_VISUALIZATION.md) | Chart styling, colors, axis config, tooltips |
| 15 | [AI Experience Guidelines](15_AI_EXPERIENCE_GUIDELINES.md) | How AI features are surfaced and styled |
| 16 | [Microcopy Guidelines](16_MICROCOPY_GUIDELINES.md) | Every text element — labels, buttons, errors, status |
| 17 | [Design Decisions](17_DESIGN_DECISIONS.md) | Key architectural decisions with rationale and trade-offs |
| — | [Changelog](CHANGELOG.md) | Version history of all design changes |

## Implementation Order

When building a new feature or page:

```
1. Read 01_DESIGN_BIBLE.md          → Understand the visual language
2. Read 02_COMPONENT_SYSTEM.md      → Find existing components to reuse
3. Read 04_PAGE_BLUEPRINTS.md       → Check if a blueprint already exists for your page
4. Read 03_DEVELOPMENT_WORKFLOW.md  → Follow the approved process
5. Read 05_ANIMATIONS_AND_MOTION.md → Apply correct motion patterns
6. Read 06_QA_CHECKLIST.md          → Verify everything before merging
```

## Documentation Hierarchy

```
Design Bible (immutable principles)
    ├── Component System (reusable building blocks)
    │       └── must follow Design Bible tokens
    ├── Page Blueprints (composed from components)
    │       └── must use Component System
    ├── Animations & Motion (applied to all of the above)
    │       └── must follow Design Bible timing rules
    ├── UI Inventory (complete element catalog)
    │       └── cross-references Component System and Page Blueprints
    ├── Development Workflow (process rules)
    │       └── enforces all of the above
    ├── Feature Roadmap (what's built vs pending)
    │       └── informs Development Workflow priorities
    ├── Design Tokens (token reference)
    │       └── detailed values from Design Bible
    ├── Content Guidelines (voice and tone)
    │       └── applied across all user-facing text
    ├── Accessibility Guidelines (WCAG compliance)
    │       └── enforced across all components and pages
    ├── Responsive Guidelines (breakpoint behavior)
    │       └── applied to all layouts and components
    ├── Iconography (icon usage rules)
    │       └── applied across all UI elements
    ├── Data Visualization (chart patterns)
    │       └── applied to all data display
    ├── AI Experience Guidelines (AI feature patterns)
    │       └── applied to all AI-powered features
    ├── Microcopy Guidelines (text standards)
    │       └── applied to all labels, buttons, errors
    ├── Design Decisions (architectural rationale)
    │       └── informs all future decisions
    └── QA Checklist (verification)
            └── validates all of the above
```

## Rules for Future Features

1. **No new component** without checking `02_COMPONENT_SYSTEM.md` first. Reuse before you create.
2. **No new page** without a blueprint in `04_PAGE_BLUEPRINTS.md`. Plan before you build.
3. **No new animation** without checking `05_ANIMATIONS_AND_MOTION.md`. Consistency over creativity.
4. **No merge** without passing `06_QA_CHECKLIST.md`. Quality is non-negotiable.
5. **No design change** without updating this documentation. Documentation must stay current.
6. **Never modify design tokens** (colors, spacing, radius, typography scales) without explicit approval.
7. **No new UI element** without adding it to `07_UI_INVENTORY.md`. Inventory must stay complete.
8. **No new feature** without updating `08_FEATURE_ROADMAP.md`. Roadmap must reflect reality.
9. **No new token** without adding it to `09_DESIGN_TOKENS.md`. Token reference must stay current.
10. **No new copy** without checking `16_MICROCOPY_GUIDELINES.md`. Voice must stay consistent.
11. **No new icon** without checking `13_ICONOGRAPHY.md`. Icon usage must stay consistent.
12. **No new chart** without checking `14_DATA_VISUALIZATION.md`. Chart patterns must stay consistent.

## Relationship to Other Documentation

| Folder | Status | Purpose |
|--------|--------|---------|
| `/design` | **Current** — use this | Authoritative design documentation |
| `/design-review` | **Historical** — reference only | Earlier design review notes, critiques, and iteration logs |
| Root `DESIGN_TOKENS.md` | **Superseded** — see `01_DESIGN_BIBLE.md` | Original frozen token spec (some values have been updated in the prototype) |
| Root `DESIGN_AUDIT.md` | **Superseded** — see `06_QA_CHECKLIST.md` | Original audit checklist |
| Root `DESIGN_PROTOTYPE_COMPLETE.md` | **Superseded** | Prototype completion notes |
| Root `PHASE_2_3_COMPLETE.md` | **Superseded** | Phase completion notes |
| Root `MOCKUP_REVIEW.md` | **Superseded** | Early mockup review |

## Tech Stack Reference

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js | 16.2.6 |
| UI Library | React | 19 |
| Styling | Tailwind CSS | 4.2 |
| Animation | Framer Motion | 12.42 |
| Component Variants | class-variance-authority | 0.7 |
| Primitives | @base-ui/react | 1.5 |
| Icons | lucide-react | 1.16 |
| Utility | clsx + tailwind-merge | via `cn()` |
| Analytics | @vercel/analytics | 1.6 |
