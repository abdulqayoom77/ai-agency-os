# 13 — Iconography

Icon usage rules, patterns, and standards for AI Agency OS.

---

## Icon Library

**Lucide React** (`lucide-react` v1.16) — the only icon library. No exceptions.

### Why Lucide

- Consistent 24×24 grid
- Clean, minimal aesthetic matching our design philosophy
- Excellent tree-shaking
- Active maintenance
- Wide icon coverage

---

## Icon Sizes

| Size | Pixels | Tailwind Class | Usage |
|------|--------|---------------|-------|
| Micro | 12px | `h-3 w-3` | Inline with text (rare) |
| Small | 14px | `h-3.5 w-3.5` | Inline with button text |
| Default | 16px | `h-4 w-4` | Tables, list items, form inputs |
| Medium | 18px | `h-[18px] w-[18px]` | Sidebar navigation items |
| Large | 20px | `h-5 w-5` | Modal logo, auth brand icon |
| Hero | 24px | `h-6 w-6` | Hero card icons, section headers |

### Rules

1. **Default is 16px.** If unsure, use `h-4 w-4`.
2. **Sidebar is 18px.** All sidebar nav icons use `h-[18px] w-[18px]`.
3. **Buttons with text:** 14px (`h-3.5 w-3.5`).
4. **Icon-only buttons:** 16px minimum inside 32×32 or 40×40 touch target.
5. **Never scale below 12px.** Icons become illegible.

---

## Stroke Width

| Stroke | Value | Usage |
|--------|-------|-------|
| Normal | `strokeWidth={1.75}` | Default for most icons |
| Bold | `strokeWidth={2}` or `{2.5}` | Logo sparkles, emphasis |
| Light | `strokeWidth={1.5}` | Subtle/secondary icons (not commonly used) |

### Rules

1. **Default is 1.75.** If unsure, omit the `strokeWidth` prop (Lucide defaults to 2, but we override to 1.75 in most places).
2. **Bold for brand.** Logo icon and active states use `strokeWidth={2}` or `{2.5}`.
3. **Keep consistent within a context.** All sidebar icons should use the same stroke width.

---

## Icon Spacing

### With Text

```tsx
<Plus className="h-4 w-4 mr-1.5" />
Add Client
```

- **Gap:** `mr-1.5` (6px) between icon and text
- **Alignment:** `inline-flex items-center gap-2` handles alignment

### In Buttons

```tsx
<Button size="sm" className="h-9">
  <Plus className="h-4 w-4 mr-1.5" />
  Add Client
</Button>
```

- Button uses `inline-flex items-center justify-center gap-2`
- Icon is first, text is second
- No additional spacing needed beyond `gap-2`

### Icon-Only

```tsx
<button className="p-2 rounded-lg hover:bg-muted">
  <Bell className="h-[18px] w-[18px]" />
</button>
```

- Button provides padding: `p-2` (8px) minimum
- Touch target: 32×32px minimum (`p-2` on a 16px icon = 32×32)

---

## When to Use Icons

### Navigation

| Location | Icon | Example |
|----------|------|---------|
| Sidebar nav items | Entity-specific | `LayoutDashboard`, `Users`, `FolderKanban`, `CheckSquare` |
| Sidebar bottom | Utility | `Bell`, `Settings`, `LogOut` |
| Sidebar logo | Brand | `Sparkles` |
| TopNav actions | Utility | `Search`, `Plus`, `Bell`, `Sun`/`Moon` |

### Status

| Status | Icon | Usage |
|--------|------|-------|
| Success/Complete | `CheckCircle2` | Activity feed, completed tasks |
| Warning/Attention | `AlertCircle` | Dashboard "Needs Attention" |
| AI generated | `Sparkles` | AI Insights, AI Sort, AI badges |
| Time-related | `Clock`, `Calendar` | Hours, deadlines, dates |
| Trending | `TrendingUp` | Revenue hero card, metrics |
| Growth | `ArrowUpRight` | Positive deltas, external links |
| Decline | `ArrowDownRight` | Negative deltas (imported but unused in dashboard) |

### Actions

| Action | Icon | Usage |
|--------|------|-------|
| Create/Add | `Plus` | Add Client, New Project, New Task |
| Search | `Search` | Filter inputs, TopNav search |
| More options | `MoreHorizontal` | Table row actions, kanban column menu |
| Close | `X` | Modal close, side panel close |
| Navigate | `ArrowRight` | "View all" links, hover actions |
| Navigate back | `ArrowLeft` | "Back to login" |
| External link | `ExternalLink` | — (imported but unused) |
| Drag | `GripVertical` | Kanban card drag handle |

### Data Display

| Context | Icon | Usage |
|---------|------|-------|
| Users/People | `Users` | Client count, team members |
| Projects | `FolderKanban` | Project count, project nav |
| Tasks | `CheckSquare` | Task count, task nav |
| Revenue | `TrendingUp` | Revenue hero card |
| Time | `Clock` | Hours tracked |
| Calendar | `Calendar` | Due dates, deadlines |
| Target | `Target` | Goals, deadlines |
| Messages | `MessageSquare` | Comment count |
| AI | `Sparkles` | AI features |
| Zap/Speed | `Zap` | AI-generated content in activity feed |
| Finance | `CreditCard` | Finance nav item |
| Mail | `Mail` | Email fields, contact info |
| Phone | `Phone` | Phone fields |
| Eye/EyeOff | `Eye`, `EyeOff` | Password visibility toggle |

---

## When NOT to Use Icons

1. **In page titles.** Titles are text-only. Icons go in buttons and nav items.
2. **Decoratively.** Every icon must communicate something.
3. **As the only indicator.** Always pair with text (except in icon-only buttons with `aria-label`).
4. **In long-form content.** AI insights, descriptions, and messages are text-only.
5. **For emphasis.** Don't add icons to make something "look better."

---

## Icon Color Rules

### Navigation Icons

| State | Color | Class |
|-------|-------|-------|
| Default | Muted foreground | `text-muted-foreground` |
| Hover | Foreground | `text-foreground` (via `group-hover/item:text-foreground`) |
| Active | Foreground | `text-foreground` |

### Status Icons

| Status | Color | Background |
|--------|-------|-----------|
| Success | `text-emerald-500` | `bg-emerald-500/10` |
| Warning | `text-amber-500` | `bg-amber-500/10` |
| Info | `text-blue-500` | `bg-blue-500/10` |
| Destructive | `text-rose-500` | `bg-rose-500/10` |
| AI | `text-violet-500` | `bg-violet-500/10` |

### Action Icons

| Context | Color |
|---------|-------|
| In buttons with text | Inherits button text color |
| Icon-only buttons | `text-muted-foreground` |
| Hover state | `text-foreground` |
| Primary action | `text-primary` |

### Rules

1. **Never hardcode icon colors** — use the status/action patterns above.
2. **Icons inherit** from their container in most cases.
3. **AI icons** always use violet/indigo palette.

---

## Icon Consistency Rules

1. **One icon per concept.** "Clients" always uses `Users`. Never `User` or `UserPlus`.
2. **Same context = same size.** All sidebar icons are 18px. All table icons are 16px.
3. **Same context = same stroke.** All sidebar icons use `strokeWidth={1.75}`.
4. **Don't mix libraries.** Lucide only.
5. **Don't use brand icons** (GitHub, Twitter, etc.) — use generic equivalents.
6. **Don't use emoji as icons.** Use Lucide icons exclusively.
7. **Don't animate icons** unless they are the primary focus of the animation (e.g., spinner).

---

## Icon Inventory

### Currently Used Icons (by file)

| File | Icons Used |
|------|-----------|
| `sidebar.tsx` | `LayoutDashboard`, `Users`, `FolderKanban`, `CheckSquare`, `Settings`, `ChevronLeft`, `LogOut`, `Sparkles`, `CreditCard`, `Bell` |
| `top-nav.tsx` | `Moon`, `Sun`, `Search`, `Command`, `Plus`, `Bell` |
| `dashboard/content.tsx` | `ArrowUpRight`, `Users`, `FolderKanban`, `TrendingUp`, `CheckCircle2`, `AlertCircle`, `Zap`, `Clock`, `Sparkles`, `ArrowRight`, `Calendar`, `Target` |
| `clients/content.tsx` | `Plus`, `Search`, `MoreHorizontal`, `Mail`, `Phone`, `ArrowUpRight` |
| `projects/content.tsx` | `Plus`, `Search`, `MoreHorizontal`, `ExternalLink`, `Users`, `Calendar`, `ArrowRight` |
| `tasks/content.tsx` | `Plus`, `Search`, `Calendar`, `MessageSquare`, `MoreHorizontal`, `Sparkles`, `GripVertical` |
| `auth/login/page.tsx` | `Mail`, `Lock`, `Eye`, `EyeOff`, `ArrowRight`, `Sparkles` |
| `auth/register/page.tsx` | `Mail`, `Lock`, `Eye`, `EyeOff`, `ArrowRight`, `Sparkles`, `Check` |
| `auth/forgot-password/page.tsx` | `Mail`, `ArrowRight`, `ArrowLeft`, `Sparkles`, `Check` |
| `premium-modal.tsx` | `X` |

### Imported but Unused

| Icon | File | Status |
|------|------|--------|
| `ArrowDownRight` | `dashboard/content.tsx` | Removed in QA pass |
| `ExternalLink` | `projects/content.tsx` | Imported, not rendered |
