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

**Route:** `/`
**Source:** `components/dashboard/content.tsx`
**Purpose:** Mission control — the first thing users see. Revenue, metrics, alerts, activity, AI insights.

### Layout

```
┌─────────────────────────────────────────────────────────┐
│ ┌──────────────────────────────────┐ ┌───────────────┐ │
│ │  Revenue Hero Card               │ │ Greeting Card │ │
│ │  (gradient, sparkline, progress) │ │ + Alerts      │ │
│ │  lg:col-span-2                   │ │ lg:col-span-1 │ │
│ └──────────────────────────────────┘ └───────────────┘ │
│                                                         │
│ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐           │
│ │Metric 1│ │Metric 2│ │Metric 3│ │Metric 4│           │
│ │2 cols  │ │        │ │        │ │        │           │
│ └────────┘ └────────┘ └────────┘ └────────┘           │
│                                                         │
│ ┌──────────────────────────────┐ ┌──────────────────┐  │
│ │  Needs Attention             │ │ AI Insights      │  │
│ │  (3 items)                   │ │ (dark card)      │  │
│ │  lg:col-span-3               │ │ lg:col-span-2    │  │
│ ├──────────────────────────────┤ ├──────────────────┤  │
│ │  Recent Activity             │ │ Upcoming         │  │
│ │  (4 items)                   │ │ Deadlines (3)    │  │
│ │                              │ ├──────────────────┤  │
│ │                              │ │ ⌘K keyboard tip  │  │
│ └──────────────────────────────┘ └──────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Sections

| Section | Grid | Components |
|---------|------|-----------|
| Hero row | `grid-cols-1 lg:grid-cols-3 gap-5` | Revenue hero Card (col-span-2), Greeting Card |
| Metrics row | `grid-cols-2 lg:grid-cols-4 gap-4` | 4 Metric Cards |
| Two-column | `grid-cols-1 lg:grid-cols-5 gap-5` | Left (col-span-3): Needs Attention + Activity. Right (col-span-2): AI + Deadlines + Tip |

### Components Used

- `Card`, `CardContent` from `components/ui`
- `pageContainerVariants`, `pageItemVariants` from `lib/animations.ts`
- Icons: `ArrowUpRight`, `Users`, `FolderKanban`, `TrendingUp`, `CheckCircle2`, `AlertCircle`, `Zap`, `Clock`, `Sparkles`, `ArrowRight`, `Calendar`, `Target`

### Interactions

- Cards: `hover:shadow-md transition-all duration-200 cursor-pointer`
- Needs Attention items: Click to view (future: navigate to detail)
- Activity items: Hover highlights row
- "View all" links: `text-xs text-primary font-medium hover:underline`
- "Open AI Studio →" button: `bg-primary/10 text-primary`

### Responsive

| Breakpoint | Behavior |
|-----------|----------|
| < 768px | Single column. Hero and greeting stack. Metrics 2-col. |
| 768px - 1024px | 2-col grids. |
| > 1024px | Full 3-column and 5-column layouts. |

### Loading State

Not yet implemented. Future: skeleton cards matching each section dimensions.

### Empty State

Not yet implemented. Future: "Welcome to Agency OS" onboarding state.

### Future Scalability

- Revenue chart (replace sparkline with interactive chart)
- Customizable widget layout (drag-to-reorder)
- Date range selector for metrics
- Activity feed with pagination

---

## Clients

**Route:** `/clients`
**Source:** `components/clients/content.tsx`
**Purpose:** Manage all client relationships. Table view with quick-view side panel.

### Layout

```
┌─────────────────────────────────────────────────────┐
│ Clients                              [Add Client]    │
│ 24 clients · 18 active                              │
│                                                      │
│ [🔍 Filter clients...] [all] [active] [inactive]    │
│                                                      │
│ ┌─────────────────────────────────────────────────┐ │
│ │ Client | Status | Revenue | Projects | Since | ⋯│ │
│ ├─────────────────────────────────────────────────┤ │
│ │ [AC] Acme Corp    Active   $24,500    3    Jan │ │
│ │ [TS] TechStart    Active   $18,200    2    Feb │ │
│ │ [DS] Design Pro   Active   $12,800    1    Dec │ │
│ │ [MV] Marketing    Inactive $0          0    Nov │ │
│ └─────────────────────────────────────────────────┘ │
│                                                      │
│ (Side Panel — opens on row click)                   │
│ ┌──────────────────────┐                            │
│ │ Client Details    ✕  │                            │
│ │ [Avatar]             │                            │
│ │ Name + Badge         │                            │
│ │ Email, Phone         │                            │
│ │ Revenue, Projects    │                            │
│ │ Quick Actions        │                            │
│ └──────────────────────┘                            │
└─────────────────────────────────────────────────────┘
```

### Sections

| Section | Components |
|---------|-----------|
| Header | `motion.div` with page title + "Add Client" button |
| Search/Filter | Input with Search icon + filter tabs |
| Table | Card > Table with 6 columns |
| Side Panel | Fixed right panel (400px wide) |

### Table Columns

| Column | Width | Alignment |
|--------|-------|-----------|
| Client (avatar + name + email) | `w-[300px]` | Left |
| Status (badge) | auto | Left |
| Revenue (mono font) | auto | Left |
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

**Route:** `/clients/[id]` (not yet implemented)
**Purpose:** Full client detail page with projects, tasks, invoices, timeline.

### Planned Layout

```
┌─────────────────────────────────────────────┐
│ ← Back to Clients    [Edit] [Delete]        │
│                                              │
│ [Large Avatar] Client Name                   │
│ Status Badge                                 │
│                                              │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│ │ Revenue  │ │ Projects │ │ Tasks    │     │
│ └──────────┘ └──────────┘ └──────────┘     │
│                                              │
│ [Projects Tab] [Tasks] [Timeline] [Invoices] │
│                                              │
│ (Tab content)                                │
└─────────────────────────────────────────────┘
```

### Current Status

Not implemented. The client side panel in `/clients` serves as a quick-view alternative. Full detail page is planned for production.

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

**Routes:** `/auth/login`, `/auth/register`, `/auth/forgot-password`
**Sources:**
- `app/auth/login/page.tsx`
- `app/auth/register/page.tsx`
- `app/auth/forgot-password/page.tsx`

**Purpose:** User authentication flows.

### Shared Layout (All Auth Pages)

```
┌──────────────────────┬──────────────────────┐
│                      │                      │
│  Brand Panel         │  Form Panel          │
│  (gradient bg)       │  (white/bg)          │
│  50% width           │  50% width           │
│                      │                      │
│  Logo + Tagline      │  Mobile Logo (hidden │
│  Stats               │  on desktop)         │
│  Copyright           │                      │
│                      │  Title + Subtitle    │
│                      │                      │
│                      │  Form Fields         │
│                      │                      │
│                      │  Submit Button       │
│                      │                      │
│                      │  Footer Link         │
│                      │                      │
└──────────────────────┴──────────────────────┘
```

### Brand Panel (Left)

- Background: `bg-gradient-to-br from-[#5046e5] via-[#6366f1] to-[#7c3aed]`
- Ambient glow: `bg-[radial-gradient(ellipse_at_30%_50%,rgba(255,255,255,0.1),transparent_70%)]`
- Grid pattern: `opacity-[0.03]` with 60px grid lines
- Content: Logo, headline, subheadline, stats/features, copyright

### Form Panel (Right)

- Background: `bg-background`
- Max width: `max-w-[380px]`
- Centered vertically and horizontally

### Login Page

**Title:** "Welcome back"
**Subtitle:** "Sign in to your workspace"

| Field | Type | Icon | Required |
|-------|------|------|----------|
| Email | email | `Mail` | Yes |
| Password | password | `Lock` + eye toggle | Yes |

| Extra | Details |
|-------|---------|
| Remember me | Checkbox |
| Forgot password | Link to `/auth/forgot-password` |
| Submit | "Sign in" → ArrowRight icon |
| Footer | "Don't have an account? Get started" → `/auth/register` |

**Loading state:** Spinner + "Signing in..."
**Success:** (not implemented — would navigate to dashboard)

### Register Page

**Title:** "Create your account"
**Subtitle:** "Get started in under a minute"

| Field | Type | Icon | Required |
|-------|------|------|----------|
| Full name | text | (none) | Yes |
| Email | email | `Mail` | Yes |
| Password | password | `Lock` + eye toggle | Yes |

**Password strength indicator:**
- Weak (≤5 chars): `bg-rose-500`
- Medium (6-8 chars): `bg-amber-500`
- Strong (>8 chars): `bg-emerald-500`
- Visual: 3-segment bar + text label

| Extra | Details |
|-------|---------|
| Terms checkbox | "I agree to the Terms and Privacy Policy" |
| Submit | "Create account" → ArrowRight icon |
| Footer | "Already have an account? Sign in" → `/auth/login` |

**Loading state:** Spinner + "Creating account..."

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
