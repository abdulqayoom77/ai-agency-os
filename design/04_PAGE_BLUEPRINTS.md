# 04 — Page Blueprints

Every page in AI Agency OS documented: layout, sections, components, interactions, responsive behavior, and future scalability.

---

## Table of Contents

- [Dashboard](#dashboard)
- [Clients](#clients)
- [Client Detail](#client-detail)
- [Projects](#projects)
- [Project Detail](#project-detail)
- [Tasks](#tasks)
- [Task Detail](#task-detail)
- [Authentication](#authentication)
- [Settings](#settings)
- [Notifications](#notifications)
- [AI Studio](#ai-studio)
- [Finance](#finance)
- [Calendar](#calendar)
- [Team](#team)
- [404 / Error Pages](#404--error-pages)

---

## Dashboard

**Route:** `/dashboard`
**Source:** `app/(dashboard)/dashboard/page.tsx`
**Purpose:** Mission control — the first thing users see. Personal greeting, revenue overview, KPIs, activity, AI insights, deadlines.

### Layout (Redesigned — v2.0)

```
┌─────────────────────────────────────────────────────────┐
│ Good morning, Abdul          Wed, July 12 2026          │
│ Here's your agency overview.                            │
├─────────────────────────────────┬───────────────────────┤
│                                 │  Needs Attention      │
│  Revenue Overview               │  ● 3 clients need     │
│  $24,500  [+18%]                │    contact             │
│  ████████████░░ 75% of goal     │  ● 2 project budgets  │
│  [sparkline chart]              │    alerts              │
│                                 │  ● Schedule Q3 review  │
│  ← lg:col-span-3 →             │                        │
│                                 │  Open AI Studio →     │
│                                 │  ← lg:col-span-2 →   │
├──────┬──────┬──────┬────────────┤                        │
│ 12   │  8   │ 64   │  $24.5k   ├───────────────────────┤
│Client│Proj  │Tasks │  Revenue   │  Upcoming Deadlines   │
│+3    │+2    │+18%  │  +12%      │  ● Website Redesign   │
│      │      │      │            │    Tomorrow (high)     │
│← lg:col-span-4 →              │  ● Mobile App MVP     │
│                                │    Friday (medium)     │
├────────────────────────────────┤  ● Brand Guidelines   │
│  Recent Activity               │    Next week (low)     │
│  ● New client: Acme Corp       │                        │
│  ● Project completed           │  ← lg:col-span-2 →   │
│  ● Task completed              ├───────────────────────┤
│  ● Invoice paid                │  ⌘K Quick search      │
│                                │                        │
│  ← lg:col-span-3 →            │  ← lg:col-span-2 →   │
└────────────────────────────────┴───────────────────────┘
```

### Sections

| Section | Grid | Components |
|---------|------|-----------|
| Greeting | Full width | `GreetingSection` — personalized greeting + date |
| Hero row | `grid-cols-1 lg:grid-cols-5 gap-4` | `RevenueOverview` (col-span-3), `AiNeedsAttention` (col-span-2) |
| KPI row | `grid-cols-2 lg:grid-cols-4 gap-3` | `MiniKpiCards` — 4 compact stat cards |
| Two-column | `grid-cols-1 lg:grid-cols-5 gap-4` | Left (col-span-3): `RecentActivity`. Right (col-span-2): `UpcomingDeadlines` + `CmdKTip` |

### Components

| Component | File | Purpose |
|-----------|------|---------|
| `GreetingSection` | `dashboard/greeting-section.tsx` | Personalized time-based greeting with date |
| `RevenueOverview` | `dashboard/revenue-overview.tsx` | Dominant revenue card with sparkline, progress bar, trend |
| `AiNeedsAttention` | `dashboard/ai-needs-attention.tsx` | Actionable AI insights with colored alert items |
| `MiniKpiCards` | `dashboard/mini-kpi-cards.tsx` | Compact stat cards with colored icons and trend indicators |
| `RecentActivity` | `dashboard/recent-activity.tsx` | Activity feed with timestamps and detail text |
| `UpcomingDeadlines` | `dashboard/upcoming-deadlines.tsx` | Deadline list with urgency color coding |
| `CmdKTip` | `dashboard/cmd-k-tip.tsx` | Keyboard shortcut hint for command palette |
| `Sparkline` | `shared/sparkline.tsx` | Reusable SVG sparkline with gradient fill |

### Design Principles

1. **Visual hierarchy** — Revenue is dominant (60% width), KPIs are compact, activity is secondary
2. **Varied card sizes** — Not all cards are the same rectangle. Revenue is large, KPIs are small, deadlines are medium
3. **Color-coded alerts** — Each AI insight has a distinct color (amber, rose, primary) for instant recognition
4. **Urgency coding** — Deadlines use red/amber/gray for high/medium/low urgency
5. **Actionable, not decorative** — AI card shows "Needs Attention" with specific actions, not random insights
6. **Personal greeting** — Time-based greeting makes the product feel like YOUR workspace
7. **Integrated sparkline** — Revenue has a mini chart showing trend over time
8. **Animated progress** — Revenue progress bar animates on load for visual interest

### Interactions

- Revenue card: hover elevates shadow
- KPI cards: hover elevates shadow, subtle border change
- Activity items: hover highlights row
- Deadlines: hover elevates border
- "Open AI Studio →": primary color link
- "View all": muted text link
- Cmd+K hint: visual keyboard shortcut display

### Responsive

| Breakpoint | Behavior |
|-----------|----------|
| < 768px | Single column. Revenue full width. KPIs 2-col. Activity + deadlines stack. |
| 768px - 1024px | 2-col grids. |
| > 1024px | Full 5-column layout. Revenue 3col, AI 2col. Activity 3col, Deadlines 2col. |

### Loading State

Not yet implemented. Future: skeleton cards matching each section dimensions.

### Empty State

Not yet implemented. Future: "Welcome to Agency OS" onboarding state.

### Future Scalability

- Revenue chart (replace sparkline with interactive chart)
- Customizable widget layout (drag-to-reorder)
- Date range selector for metrics
- Activity feed with pagination
- Real-time data from database

---

## Clients

**Route:** `/clients`
**Source:** `components/clients/client-list.tsx`
**Purpose:** Manage all client relationships. Premium data grid with avatars, inline contact info, and status indicators.

### Layout (Redesigned — v2.0)

```
┌─────────────────────────────────────────────────────────┐
│ Clients                                                 │
│ Manage your agency's client relationships.              │
│                                                         │
│ 12 total  8 active  2 inactive  2 leads                 │
│                                                         │
│ [🔍 Search clients...]  [All][Active][Inactive][Lead] [+Add] │
│                                                         │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ Client        │ Contact      │ Company │ Status │ → │ │
│ ├─────────────────────────────────────────────────────┤ │
│ │ [AC] Acme Corp│ ✉ acme@...   │ Acme    │ ●Active│ → │ │
│ │ [TS] TechStart│ ✉ hi@...     │ TechS   │ ●Active│ → │ │
│ │ [DS] Design Co│ ✉ hello@...  │ Design  │ ○Lead  │ → │ │
│ │ [MV] Marketing│ —            │ —       │ ○Inact │ → │ │
│ └─────────────────────────────────────────────────────┘ │
│                                                         │
│ Showing 4 of 12 clients                                 │
└─────────────────────────────────────────────────────────┘
```

### Sections

| Section | Components |
|---------|-----------|
| Header | `PageHeader` with title + description |
| Stats row | Total, active, inactive, lead counts with color coding |
| Search/Filter | Integrated search + segmented filter control |
| Table | Data grid with avatars, contact icons, status chips, hover arrow |
| Footer | Client count text |

### Table Columns

| Column | Width | Content |
|--------|-------|---------|
| Client | `w-[300px]` | Avatar (colored gradient circle with initials) + name + email (mobile) |
| Contact | auto | Email icon + email, Phone icon + phone (hidden mobile) |
| Company | auto | Building icon + company name (hidden mobile) |
| Status | auto | Status chip with colored dot indicator |
| Since | auto | Formatted date (hidden mobile) |
| Actions | `w-12` | Arrow icon (appears on row hover) |

### Design Principles

1. **Client avatars** — Colored gradient circles with initials (like Attio). Each client gets a unique color based on name hash.
2. **Integrated filter control** — Segmented control (not separate buttons) with active state shadow.
3. **Row hover actions** — Arrow icon appears on hover, guiding users to click through.
4. **Status chips** — Custom styled with colored dots (not generic badges).
5. **Contact icons** — Small mail/phone/building icons for instant recognition.
6. **Stats row** — Color-coded counts (green for active, amber for leads).
7. **Better empty state** — More descriptive, explains value.

### Interactions

- **Row hover:** Arrow icon fades in, name turns primary color
- **Avatar:** Unique color per client, consistent across the app
- **Filter control:** Segmented control with smooth active state transition
- **Search:** Real-time filtering as you type
- **Add button:** Opens modal with client form

### Responsive

| Breakpoint | Behavior |
|-----------|----------|
| < 768px | Table scrolls horizontally. Contact/Company/Date columns hidden. Email shown below name. |
| 768px - 1024px | Contact column visible. Company/Date hidden. |
| > 1024px | Full table with all columns. |

### Empty State

- Icon: UsersIcon in muted circle
- Title: "No clients yet"
- Description: "Get started by adding your first client. Clients help you organize projects, track communications, and manage relationships."
- Action: "Add Client" button
| Projects (count) | auto | Left |
| Since (date) | auto | Left |
| Actions (⋯) | `w-12` | Right |

### Interactions

- **Row click:** Opens/closes side panel for that client
- **Row hover:** `hover:bg-muted/30`, action button appears
- **Action button:** `opacity-0 group-hover:opacity-100`
- **Add Client button:** Opens modal with form
- **Search:** Filters table rows by name or email (real-time)
- **Side panel close:** Click ✕ button or click same row again

### Modal Form Fields

| Field | Type | Required |
|-------|------|----------|
| Name | text | Yes |
| Email | email | Yes |
| Phone | text | No |

### Responsive

| Breakpoint | Behavior |
|-----------|----------|
| < 768px | Table scrolls horizontally. Side panel becomes full-width overlay. |
| > 768px | Table fills width. Side panel is 400px from right. |

### Empty State

Not yet implemented. Future: "No clients yet" with illustration + "Add your first client" CTA.

---

## Client Detail

**Route:** `/clients/[clientId]`
**Source:** `components/clients/client-detail.tsx`
**Purpose:** Premium client profile page with contact info, notes, and quick actions.

### Layout (Redesigned — v2.0)

```
┌─────────────────────────────────────────────────────────┐
│ ← Clients                                               │
│                                                         │
│ [Avatar]  Client Name                    [Email] [Call] │
│           ● Active · Acme Corp            [Edit] [Del]  │
│                                                         │
│ ┌──────────────────────────────┐ ┌────────────────────┐ │
│ │ Contact Information          │ │ Notes              │ │
│ │                              │ │                    │ │
│ │ ✉ Email     acme@...    [复制]│ │ No notes yet       │ │
│ │ ☎ Phone     +1 234...   [复制]│ │ Add notes about   │ │
│ │ 🏢 Company  Acme Corp        │ │ this client        │ │
│ │                              │ │                    │ │
│ └──────────────────────────────┘ └────────────────────┘ │
│                                                         │
│ 📅 Created July 12, 2026   🆔 ID: abc12345...          │
└─────────────────────────────────────────────────────────┘
```

### Sections

| Section | Components |
|---------|-----------|
| Back navigation | Subtle text link with arrow animation |
| Profile header | `ClientAvatar` + name + `StatusBadge` + company |
| Quick actions | Email/Call (if data exists) + Edit + Delete |
| Contact card | Email/Phone/Company with icons, copy buttons |
| Notes card | Pre-wrap text or empty state |
| Metadata | Created date + truncated ID |

### Design Principles

1. **Profile header** — Large avatar + name + status + company. Clear visual identity.
2. **Quick actions** — Email/Call buttons open mail/tel links. Edit/Delete on the right.
3. **Clickable contacts** — Email opens mailto:, phone opens tel:. Copy buttons for quick clipboard.
4. **Copy to clipboard** — One-click copy for email/phone with toast confirmation.
5. **Better empty state** — Dashed border placeholder for notes (not just "No notes" text).
6. **Metadata footer** — Created date + truncated client ID for reference.
7. **Back navigation** — Subtle text link with arrow animation (not a heavy button).
8. **Premium spacing** — space-y-8 between sections. Generous whitespace.

### Interactions

- **Back arrow:** Slides left on hover
- **Email/Call buttons:** Open mailto:/tel: links
- **Copy buttons:** Copy to clipboard + toast confirmation
- **Edit button:** Opens modal with client form
- **Delete button:** Confirmation dialog → delete → redirect

### Responsive

| Breakpoint | Behavior |
|-----------|----------|
| < 768px | Profile stacks vertically. Action buttons wrap. Cards stack. |
| > 768px | Profile horizontal. Action buttons right-aligned. Cards side-by-side. |

---

## Projects

**Route:** `/projects`
**Source:** `components/projects/content.tsx`
**Purpose:** Project management with featured active projects and compact list for others.

### Layout

```
┌─────────────────────────────────────────────────────┐
│ Projects                           [New Project]    │
│ 4 projects · 2 active                              │
│                                                      │
│ [🔍 Filter projects...] [all] [active] [review] [completed] │
│                                                      │
│ ── ACTIVE ────────────────────────────────────────── │
│ ┌──────────────────────┐ ┌──────────────────────┐   │
│ │ ▬ Website Redesign   │ │ ▬ Mobile App MVP     │   │
│ │ [AC] Acme Corp       │ │ [TS] TechStart       │   │
│ │ ████████░░ 18/24 75% │ │ ████░░░░░░ 9/20 45%  │   │
│ │ 👥2  📅Mar 15        │ │ 👥2  📅Apr 20        │   │
│ └──────────────────────┘ └──────────────────────┘   │
│                                                      │
│ ── OTHER ─────────────────────────────────────────── │
│ ┌─────────────────────────────────────────────────┐ │
│ │ [DS] Brand Guidelines  DSP · Feb 28  ████░ 90%  │ │
│ │ [AC] E-commerce        AC  · Jan 30  ████░ 100% │ │
│ └─────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

### Sections

| Section | Grid | Components |
|---------|------|-----------|
| Header | flex row | Page title + "New Project" button |
| Search/Filter | flex row | Input + filter tabs |
| Active Projects | `grid-cols-1 md:grid-cols-2 gap-4` | Featured project Cards |
| Other Projects | Single Card wrapper | Compact list rows |

### Active Project Card

```
┌──────────────────────────────┐
│ ▬▬▬ (color accent bar)       │  ← h-1 gradient bar matching client color
│ [AC] Website Redesign        │  ← Avatar + name + client
│      Acme Corporation        │
│                              │
│ 18/24 tasks          75%     │  ← Progress section
│ ████████████░░░░░░░          │
│                              │
│ 👥2  📅Mar 15    [Avatar×2]  │  ← Meta row
└──────────────────────────────┘
```

### Other Project Row

```
┌────────────────────────────────────────────────────┐
│ [DS] Brand Guidelines   DSP · Feb 28  █████░ 90%  [In Review] → │
└────────────────────────────────────────────────────┘
```

### Interactions

- Active project cards: `hover:shadow-md`, color accent bar
- "More" button: `opacity-0 group-hover:opacity-100`
- Other project rows: `hover:bg-muted/30`, arrow appears on hover
- Modal form: Create new project

### Modal Form Fields

| Field | Type | Required |
|-------|------|----------|
| Project Name | text | Yes |
| Description | text | No |
| Client | text | Yes |
| Due Date | date | No |

### Responsive

| Breakpoint | Behavior |
|-----------|----------|
| < 768px | Active projects stack to single column |
| > 768px | Active projects 2-column grid |

### Empty State

Not yet implemented.

---

## Project Detail

**Route:** `/projects/[id]` (not yet implemented)
**Purpose:** Full project view with task board, team, timeline, files.

### Planned Layout

```
┌─────────────────────────────────────────────┐
│ ← Back to Projects    [Edit] [Archive]      │
│                                              │
│ Project Name                                 │
│ Client: Acme Corp  ·  Due: Mar 15           │
│ Status: In Progress                          │
│                                              │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│ │ Progress │ │ Tasks    │ │ Team     │     │
│ │ 75%      │ │ 18/24    │ │ 2 members│     │
│ └──────────┘ └──────────┘ └──────────┘     │
│                                              │
│ [Board View] [List View] [Timeline] [Files]  │
│                                              │
│ (Kanban or List content)                     │
└─────────────────────────────────────────────┘
```

### Current Status

Not implemented. Project data is accessible via the project cards on `/projects`.

---

## Tasks

**Route:** `/tasks`
**Source:** `components/tasks/content.tsx`
**Purpose:** Task management via kanban board with drag support (visual only in prototype).

### Layout

```
┌─────────────────────────────────────────────────────────┐
│ Tasks                               [AI Sort] [New Task]│
│ 6 tasks · 5 open                                       │
│                                                         │
│ [🔍 Filter tasks...]                                   │
│                                                         │
│ ┌────────────┐ ┌────────────┐ ┌──────────┐ ┌────────┐ │
│ │ ● To Do    │ │ ● In Prog  │ │ ● Review │ │ ● Done │ │
│ │ 2          │ │ 2          │ │ 1        │ │ 1      │ │
│ ├────────────┤ ├────────────┤ ├──────────┤ ├────────┤ │
│ │ [Card]     │ │ [Card]     │ │ [Card]   │ │[Card]  │ │
│ │ [Card]     │ │ [Card]     │ │          │ │        │ │
│ │            │ │            │ │          │ │        │ │
│ │            │ │            │ │          │ │        │ │
│ └────────────┘ └────────────┘ └──────────┘ └────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Sections

| Section | Grid | Components |
|---------|------|-----------|
| Header | flex row | Page title + "AI Sort" button + "New Task" button |
| Search | flex row | Input with search icon |
| Kanban | `grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5` | 4 column containers |

### Kanban Columns

| Column | Status | Dot | Tasks (mock) |
|--------|--------|-----|-------------|
| To Do | `todo` | `bg-zinc-400` | Create color palette, Design logo variations |
| In Progress | `in-progress` | `bg-blue-500` | Design homepage wireframes, Implement authentication |
| Review | `review` | `bg-amber-500` | Write API documentation |
| Done | `done` | `bg-emerald-500` | Setup database |

### Card Structure

See [Kanban Cards](02_COMPONENT_SYSTEM.md#kanban-cards) in Component System.

### Interactions

- **AI Sort button:** Opens future AI prioritization (currently decorative)
- **Column menu:** `MoreHorizontal` icon button per column
- **Card hover:** Shadow elevation increase
- **Card drag handle:** `GripVertical` icon, visible on hover
- **New Task button:** Opens modal form

### Modal Form Fields

| Field | Type | Required |
|-------|------|----------|
| Title | text | Yes |
| Description | text | No |
| Project | text | Yes |
| Due Date | date | No |

### Responsive

| Breakpoint | Behavior |
|-----------|----------|
| < 768px | Single column kanban, all columns stack vertically |
| 768px - 1024px | 2-column kanban |
| > 1024px | Full 4-column kanban |

### Empty State

Each column has its own empty state:

```tsx
<div className="flex flex-col items-center justify-center py-8 px-4 rounded-xl border border-dashed border-border/50">
  <p className="text-xs text-muted-foreground">No tasks</p>
</div>
```

---

## Task Detail

**Route:** `/tasks/[id]` (not yet implemented)
**Purpose:** Full task view with description, subtasks, comments, activity.

### Planned Layout

```
┌─────────────────────────────────────────────┐
│ ← Back to Tasks     [Edit] [Delete]         │
│                                              │
│ Design homepage wireframes                   │
│ URGENT · Website Redesign · Assigned to AC   │
│                                              │
│ ┌──────────────────┐ ┌──────────────────┐   │
│ │ Subtasks (3/5)   │ │ Details          │   │
│ │ ☑ Wireframe 1    │ │ Due: Mar 10      │   │
│ │ ☑ Wireframe 2    │ │ Priority: High   │   │
│ │ ☑ Wireframe 3    │ │ Status: In Prog  │   │
│ │ ☐ Wireframe 4    │ │                  │   │
│ │ ☐ Wireframe 5    │ │                  │   │
│ └──────────────────┘ └──────────────────┘   │
│                                              │
│ Comments (2)                                 │
│ [Comment input]                              │
└─────────────────────────────────────────────┘
```

### Current Status

Not implemented. Task data is accessible via the kanban on `/tasks`.

---

## Authentication

**Routes:** `/login`, `/register`
**Sources:**
- `app/(auth)/layout.tsx`
- `app/(auth)/login/page.tsx`
- `app/(auth)/register/page.tsx`
- `components/auth/auth-card.tsx`
- `components/auth/login-form.tsx`
- `components/auth/register-form.tsx`
- `components/auth/github-button.tsx`

**Purpose:** User authentication flows.

### Shared Layout (All Auth Pages) (Redesigned — v2.0)

```
┌──────────────────────┬──────────────────────┐
│                      │                      │
│  Brand Panel         │  Form Panel          │
│  (gradient bg)       │  (white/bg)          │
│  50% width           │  50% width           │
│                      │                      │
│  Logo + Brand        │  Mobile Logo (hidden │
│                      │  on desktop)         │
│  "The operating      │                      │
│   system for         │  Title + Subtitle    │
│   AI-powered         │                      │
│   agencies."         │  GitHub Button       │
│                      │                      │
│  Description         │  "or continue with   │
│                      │   email" divider     │
│  ┌────┬────┬────┐   │                      │
│  │10K+│ 50+│99.9│   │  Form Fields         │
│  │Agen│Inte│Up  │   │                      │
│  └────┴────┴────┘   │  Submit Button       │
│                      │                      │
│  Copyright           │  Footer Link         │
│                      │                      │
└──────────────────────┴──────────────────────┘
```

### Brand Panel (Left)

- Background: `bg-gradient-to-br from-primary via-primary/90 to-[#7c3aed]`
- Grid overlay: `bg-[size:48px_48px]` with white/4% opacity lines
- Ambient glow: Two blur circles (white/10 top-right, white/5 bottom-left)
- Content: Logo, headline (text-3xl lg:text-4xl), description, stats grid, copyright
- Stats have `border border-white/10` for subtle definition

### Form Panel (Right)

- Background: `bg-background`
- Max width: `max-w-md` (448px)
- Centered vertically and horizontally
- Space between sections: `space-y-8` (auth card), `space-y-5` (form content)

### Login Page

**Title:** "Welcome back"
**Subtitle:** "Sign in to your workspace"

| Element | Details |
|---------|---------|
| GitHub button | "Continue with GitHub" — outline variant, h-10 |
| Divider | "or continue with email" — subtle, centered |
| Submit | "Sign in" → full width |
| Footer | "Don't have an account? Get started" → primary color link |

### Register Page

**Title:** "Create your account"
**Subtitle:** "Get started in under a minute"

| Element | Details |
|---------|---------|
| Submit | "Create account" → full width |
| Footer | "Already have an account? Sign in" → primary color link |

### Design Principles

1. **Premium brand panel** — Gradient with grid overlay and ambient glow. Stats have subtle borders.
2. **Clean form side** — Generous spacing, refined inputs, clear hierarchy.
3. **Better divider** — "or continue with email" instead of just "or".
4. **Refined GitHub button** — "Continue with GitHub" (more inviting than "Sign in with").
5. **Better mobile** — Logo shown on mobile, hidden on desktop (brand panel replaces it).
6. **Footer links** — Primary color, font-medium, smooth transition.
7. **Consistent spacing** — space-y-8 between major sections, space-y-5 within form.

### Forgot Password Page

**Title:** "Reset password"
**Subtitle:** "Enter your email and we'll send you a reset link."

| Field | Type | Icon | Required |
|-------|------|------|----------|
| Email | email | `Mail` | Yes |

| Extra | Details |
|-------|---------|
| Back link | "← Back to login" → `/auth/login` |
| Submit | "Send reset link" → ArrowRight icon |

**Loading state:** Spinner + "Sending..."
**Success state:** Check icon + "Check your email" + email address + "Link expires in 24 hours" + "Try another email" link

### Responsive

| Breakpoint | Behavior |
|-----------|----------|
| < 1024px | Left brand panel hidden. Mobile logo shown above form. |
| > 1024px | Split layout: 50/50 |

### Input Styling (Auth-specific)

Auth inputs use larger radius and padding than dashboard inputs:

```tsx
className="w-full pl-10 pr-4 py-2.5 bg-muted/50 border border-border rounded-xl text-sm"
```

vs dashboard filter inputs:

```tsx
className="pl-9 h-9 bg-muted/50 border-0"
```

---

## Settings

**Route:** `/settings`
**Status:** Not implemented. Linked in sidebar.

### Planned Content

- Profile settings (name, email, avatar)
- Workspace settings (agency name, timezone)
- Notification preferences
- Theme preference (light/dark/system)
- API keys
- Billing
- Danger zone (delete account)

---

## Notifications

**Route:** `/notifications`
**Status:** Not implemented. Linked in sidebar with badge count (3).

### Planned Content

- Notification inbox with unread/read states
- Notification types: task assigned, project update, payment received, AI insight
- Mark all as read
- Notification preferences link

---

## AI Studio

**Route:** `/ai`
**Status:** Not implemented. Referenced in TopNav page names.

### Planned Content

- AI chat interface
- AI-generated project proposals
- AI client health scoring
- AI revenue forecasting
- AI task prioritization

---

## Finance

**Route:** `/finance`
**Status:** Not implemented. Linked in sidebar under BUSINESS section.

### Planned Content

- Revenue overview
- Invoice management
- Payment tracking
- Financial reports
- Expense tracking

---

## Calendar

**Route:** `/calendar`
**Status:** Not implemented. Planned as a future module.

### Planned Content

- Monthly/weekly/daily views
- Task deadlines
- Project milestones
- Team availability

---

## Team

**Route:** `/team`
**Status:** Not implemented. Planned as a future module.

### Planned Content

- Team member list
- Role management
- Activity per member
- Workload distribution

---

## 404 / Error Pages

**Routes:** `/_not-found`, `500`
**Status:** Next.js default error pages are generated (seen in build output), but custom error pages are not implemented.

### Planned Content

**404:**
- "Page not found" message
- Illustration
- "Go to Dashboard" CTA
- Search

**500:**
- "Something went wrong" message
- Illustration
- "Try again" CTA
- "Contact support" link

---

## Future Module Placeholder Template

When adding a new module, use this blueprint template:

```markdown
## {Module Name}

**Route:** `/{module}`
**Status:** Not implemented / In progress / Complete

### Purpose
One sentence describing what this module does.

### Layout
ASCII diagram of the page layout.

### Sections
Table of sections with grid config and components.

### Interactions
List of all user interactions.

### Responsive
Table of breakpoint behaviors.

### Loading State
Description of skeleton/placeholder.

### Empty State
Description of zero-data state.

### Error State
Description of error handling.
```
