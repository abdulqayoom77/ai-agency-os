# ContextOS — Glossary

## Product

| Term | Definition |
|------|------------|
| **ContextOS** | An AI-native operating system for digital agencies. One workspace where AI understands projects, clients, tasks, notes, files, and knowledge — and actively assists with execution. |
| **Agency** | A business that provides services (marketing, design, development, content, creative) to clients. Primary target user. |
| **Workspace** | An Organization's complete data environment — clients, projects, tasks, notes, files, knowledge base, prompt templates. |
| **AI-native** | AI is embedded into every workflow, not a separate chatbot. The intelligence layer powers every module. |

## Core Entities

| Term | Definition |
|------|------------|
| **Organization** | The top-level entity. Every workspace belongs to an Organization. Users belong to Organizations through Memberships. |
| **Membership** | The relationship between a User and an Organization. Includes role (Owner, Admin, Member, Viewer). |
| **Client** | A customer of the agency. Has contact info, status, and is linked to Projects. |
| **Project** | A unit of work for a Client. Has status, tasks, notes, files, and knowledge base entries. |
| **Task** | A discrete unit of work within a Project. Has status (TODO, IN_PROGRESS, REVIEW, DONE), priority, and due date. |
| **Note** | A document or meeting note within a Project. Used for AI summarization and project context. |
| **Knowledge Base** | Reusable information (snippets, references, guides) that can be linked to Projects and used by AI for context. |
| **File** | Uploaded document, image, or asset stored in Cloudinary. |
| **Prompt Template** | A reusable AI prompt with variables. Used for drafting, summarization, and other AI workflows. |

## AI Concepts

| Term | Definition |
|------|------------|
| **Context Engine** | The system that assembles relevant workspace data (client, project, tasks, notes, files) into AI prompts. |
| **Provider Abstraction** | A layer that allows switching between AI models (Groq, OpenAI, Claude) without changing business logic. |
| **Intelligent Routing** | Automatically selecting the best AI model for each task based on complexity and cost. |
| **Progressive Autonomy** | AI earns trust by starting with user confirmation for all actions, then gradually gaining independence. |
| **AI Acceptance Rate** | Percentage of AI-generated outputs that users approve with little or no editing. Primary quality metric. |
| **AI Action** | Any AI-assisted workflow: task breakdown, summarization, drafting, insights. |

## AI Workflows (V1)

| Term | Definition |
|------|------------|
| **Project → Task Breakdown** | AI generates milestones and tasks from a project description. User reviews, edits, and saves. |
| **Summarization** | AI generates a summary of notes, project status, or other content. User can copy or save. |
| **Drafting** | AI generates emails, proposals, or client updates using templates and workspace context. User edits before sending. |
| **Workspace Insights** | AI surfaces actionable items: overdue tasks, stalled projects, inactive clients, upcoming deadlines. |

## Design System

| Term | Definition |
|------|------------|
| **Primary Card** | Default content containers — dashboard widgets, forms, analytics, AI panels. Standard elevation, `bg-card` background, subtle border. |
| **Elevated/Glass Card** | Hero sections, AI insights, onboarding, featured content. Higher elevation with `backdrop-blur-xl` frosted glass effect, gradient accents, stronger shadows. |
| **Minimal/Bordered Card** | Tables, lists, settings, secondary info. Low elevation, thin border, minimal background treatment. Optimized for readability and scanability. |
| **Card Hierarchy** | All three card variants share the same design language — spacing, border-radius (`rounded-xl`/`rounded-2xl`), shadows, typography, motion, and interaction states. The difference is elevation and emphasis, not random styling. |
| **Surface Hierarchy** | Glass for navigation and moments of delight, solid surfaces for productivity. Three tiers: (1) Glass — sidebar, top nav, hero sections, AI insights, onboarding, command palette, modals. (2) Solid elevated — forms, tables, lists, settings, CRUD, data-dense interfaces. (3) Page background — subtle branded gradients/lighting for atmosphere. |
| **Navigation Philosophy** | Sidebar = where you go (primary navigation + contextual shortcuts like Quick Actions + recent items). Top bar = what you can do globally (search, command palette, notifications, theme toggle, user profile). Page = what you can do here (context-specific actions like "Create Task" or "Generate Proposal"). Collapsed sidebar preserves functionality via icon-only buttons with tooltips. |
| **Mobile Navigation** | Desktop optimizes for navigation density; mobile optimizes for speed and one-handed usability. Three-tier mobile nav: (1) Bottom tab bar — 4-5 primary modules (Dashboard, Projects, Tasks, Clients, AI). (2) FAB (Floating Action Button) — quick creation actions (New Project/Task/Client/Note/AI), opens speed-dial or bottom sheet. Evolves into AI Action Button. (3) Hamburger/sheet — secondary modules (Knowledge Base, Files, Settings, Profile). |
| **Dashboard Philosophy** | AI-powered command center, not a widget collection. Answers three questions: What's happening? What needs my attention? What should I do next? Hierarchy: (1) Executive Hero — greeting + AI-generated workspace summary. (2) Action Center — highest-priority items requiring immediate attention, resolvable inline. (3) Business Health — KPIs, project progress, team workload. (4) AI Insights — proactive recommendations, trends, risks. (5) Recent Activity — lightweight timeline for context. No filler widgets. Every section must drive an action or provide critical context. |
| **AI Panel Philosophy** | Content is primary, AI is adaptive. Default state: full-width content. Contextual AI panel slides in when user triggers an AI action (Task Breakdown, Summarize, Draft, etc.). Resizable on desktop, bottom sheet on mobile. AI tools change based on current context (Project → task breakdown/risk analysis; Client → email drafts/meeting notes; Knowledge → summarize/rewrite). Long-term vision: unified AI Workspace Panel that follows the user across modules. |
| **Typography System** | Strict type scale with semantic tokens. Scale: Display (marketing heroes), H1 (page titles), H2 (section titles), H3 (card/panel titles), Body (default content), Body Small (supporting content), Caption (metadata/timestamps), Label (forms/UI controls). Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px. Muted text uses semantic roles (Primary, Secondary, Tertiary, Disabled, Inverse) instead of arbitrary opacity values. All typography, spacing, elevation, motion, and color are token-driven. |
| **Motion Philosophy** | Motion = function + delight. Four principles: (1) Functional Motion — state changes use animation to maintain spatial context. (2) Micro-interactions — subtle hover/press/focus responses on interactive elements. (3) AI Should Feel Alive — distinct motion language for thinking, streaming, generation. (4) Delight in Right Places — richer animations for heroes/onboarding/success, calm during productivity. Categories: Navigation Motion, State Motion, Feedback Motion, AI Motion, Micro-interactions, Celebration Motion. Respects prefers-reduced-motion. Uses transforms/opacity, avoids layout thrashing. |
| **Color System** | Full token enforcement — no hardcoded colors anywhere. All colors from CSS variables or semantic tokens. Brand colors from primary/secondary/accent tokens. Semantic colors (success, warning, info, destructive) for status/feedback. Surface tokens (surface, surface-elevated, surface-overlay, card, popover) for backgrounds. Semantic text roles (foreground, muted-foreground, secondary-foreground). Gradient tokens (gradient-brand, gradient-surface, gradient-success, gradient-warning, gradient-ai). Chart palette (Chart-1 through Chart-8) as tokens. |
| **Responsive Design** | Three-tier responsive system — component-driven, not page-driven. Mobile (<768px): single-column, bottom sheets, touch-friendly, minimal chrome. Tablet (768-1024px): two-column layouts, collapsible panels, adaptive navigation, better horizontal space use. Desktop (>1024px): persistent navigation, multi-column, AI panels, keyboard shortcuts, drag-and-drop, information density. Components define their own responsive behavior (cards stack, tables scroll/card-ify, AI panels dock/bottom-sheet, forms reflow). Every component documents behavior across all three breakpoints. |
| **Top Navigation** | Global command center with four zones: (1) Context (Left) — breadcrumbs, page title, workspace switcher. (2) Global Actions (Center) — AI-powered universal search, command palette (Cmd+K), natural language interface. (3) Contextual Actions (Right) — page-specific actions that adapt per module. (4) Workspace Controls (Far Right) — notifications, AI job status, theme toggle, help, user profile. Responsive: fully visible on desktop, overflow on tablet, essential-only on mobile. |
| **Loading & Empty States** | Loading: initial loads use layout-matching skeletons; refreshes keep content visible with shimmer/inline indicators; AI operations have streaming/thinking/progress states; long actions show progress bars; background work surfaces via notifications. Empty states: contextual with illustration, title, copy, primary CTA, optional AI suggestions. Progressive: rich onboarding for new users, lightweight for active, AI-suggested actions for power users. Every feature must define: initial load, refresh, empty, error, offline (future), AI processing states. |
| **Accessibility** | Accessible by default — built into the design system from day one, not retro-fitted. Every component includes: keyboard navigation, ARIA roles/labels, visible focus indicators, screen reader support, semantic HTML, prefers-reduced-motion, color contrast via tokens, proper touch targets. App-wide: skip-to-content, aria-current="page", heading hierarchy, focus restoration/trapping, accessible loading/empty/error states, live regions for AI streaming. Components not meeting a11y standards are not merged. |
| **Premium Quality** | Visual excellence + interaction quality + information density. Every pixel serves a purpose. Benchmark: Linear, Vercel, Raycast, Stripe, Arc, Apple. Principles: design systems over one-offs, consistency over novelty, simplicity without sacrificing capability, motion communicates not decorates, information discoverable not hidden, AI reduces cognitive load. Every screen answers "What should the user do next?" Every feature evaluated against top-tier product quality before completion. |
| **Collapsed Sidebar** | High-density productivity rail, not just icons. Nav icons with rich tooltips. Quick Actions become single "+" FAB opening compact popover. Recent Projects become avatars/initials/dots with hover tooltips. AI badges visible in icon mode. Expansion only via explicit action (toggle/shortcut), not hover. All sidebar features must support both expanded and collapsed modes from the start — collapsed is first-class. |
| **Implementation Order** | Foundation-first approach. (1) Design Foundations — tokens, typography, spacing, colors, elevation, motion, a11y, responsive rules, documentation. (2) Core UI Components — rebuild Button, Card, Input, Select, Table, Dialog, Badge, EmptyState, Loading, Navigation primitives. (3) Application Shell — Sidebar, Top Nav, Command Palette, Search, Notifications, AI command interface, layout. (4) Feature Pages — Dashboard, Clients, Projects, Tasks, Knowledge Base, Files, Prompt Templates, Settings. (5) Polish — motion, micro-interactions, keyboard shortcuts, a11y, responsive, performance, AI interactions. Every phase updates documentation. New patterns must be added to design system before use. |

## Business Model

| Term | Definition |
|------|------------|
| **Free Tier** | 1 user, limited projects, limited AI usage. |
| **Pro Tier** | Unlimited projects, full AI features, higher AI limits. $15-20/month. |
| **Team/Enterprise** | Multi-user workspaces, roles, client portal, advanced features. V2+. |

## Metrics

| Term | Definition |
|------|------------|
| **Activation Rate** | Percentage of signups who complete onboarding + create first project + complete one AI action. Target: 50%+. |
| **AI Acceptance Rate** | Percentage of AI outputs approved with little editing. Target: 75%+. |
| **Time to First Value** | How fast users get their first "AI moment" after signup. Target: <5 minutes. |
| **D7 Retention** | Percentage of users who return after 7 days. Target: 35%+. |
| **D30 Retention** | Percentage of users who return after 30 days. Target: 20%+. |
