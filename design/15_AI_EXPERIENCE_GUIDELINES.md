# 15 — AI Experience Guidelines

How AI features are surfaced, styled, and communicated throughout AI Agency OS.

---

## AI Brand Identity

### Icon

**Primary:** `Sparkles` from Lucide React

- **Size:** 24px (`h-6 w-6`) in logo, 14px (`h-3.5 w-3.5`) in inline badges
- **Stroke:** `strokeWidth={2.5}` (bold)
- **Color:** `text-violet-500` (light mode), `text-violet-400` (dark mode)

### Color Palette

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| Primary | `#8b5cf6` (violet-500) | `#a78bfa` (violet-400) | Icon, text, badges |
| Background | `#8b5cf6/10` (violet-500/10) | `#8b5cf6/15` | Badge backgrounds, subtle highlights |
| Gradient | `bg-gradient-to-br from-violet-500 to-indigo-500` | Same | Loading states, premium indicators |

### Design Principle

AI features are always **subtly branded** — never aggressive or flashy. The violet palette distinguishes AI from functional UI (blue) and status (green/amber/red) without dominating the interface.

---

## AI Feature Inventory

### 1. AI Insights Card (Dashboard)

**Location:** `components/dashboard/content.tsx` — right column of hero section

**Trigger:** Auto-generated on dashboard load (simulated)

**Content Structure:**
```
┌─────────────────────────────┐
│ ✦ AI Insights          New  │
│                             │
│ • Task velocity up 23%...   │
│ • 3 at-risk projects...     │
│ • Revenue trending...       │
│ • Best performing...        │
│                             │
│ Re-generate                  │
└─────────────────────────────┘
```

**Behavior:**
1. Card appears with `fadeIn` animation (0.8s delay after page load)
2. "New" badge pulses with `scale` animation (scale 1 → 1.15 → 1)
3. Each insight line animates in with `slideInFromRight` (staggered 0.15s)
4. First insight has sparkle prefix: `✦ Task velocity up 23%...`
5. "Re-generate" button triggers re-animation of all insights

**UI Elements:**
- Header: `Sparkles` (violet-500, 20px) + "AI Insights" (`font-semibold text-foreground`) + `Badge` "New" (`bg-violet-500/10 text-violet-600`)
- Insights: Bullet list with `text-muted-foreground text-[13px] leading-relaxed`
- Action: `Button` variant="ghost" + `RefreshCw` icon (14px) + "Re-generate" text (`text-xs text-muted-foreground`)

### 2. AI Sort Button (Projects)

**Location:** `components/projects/content.tsx` — filter tabs row

**Trigger:** Click to toggle AI-powered project sorting

**Behavior:**
1. Clicking triggers `isAiSorting` state
2. Button shows `Sparkles` icon + "AI Sort" text
3. When active: `bg-violet-500/10 text-violet-600 border border-violet-200 dark:border-violet-800`
4. Projects reorder with `staggerContainer` animation (0.05s delay between items)
5. No actual AI processing — client-side sort

**UI Pattern:**
```tsx
<Button
  variant="ghost"
  className={`... ${isAiSorting ? 'bg-violet-500/10 text-violet-600 border border-violet-200' : ''}`}
>
  <Sparkles className="h-4 w-4 mr-1.5" />
  AI Sort
</Button>
```

### 3. AI Badge (Clients)

**Location:** `components/clients/content.tsx` — in client table rows

**Trigger:** Shows for clients with `aiInsights` field

**Behavior:**
1. Badge appears next to client name/email
2. Pulsing glow animation: `shadow-[0_0_8px_rgba(139,92,246,0.3)]`
3. Always visible (not gated behind any action)

**UI Pattern:**
```tsx
{client.aiInsights && (
  <Badge className="bg-violet-500/10 text-violet-600 border-violet-200 ...">
    <Sparkles className="h-3 w-3 mr-1" />
    AI
  </Badge>
)}
```

### 4. AI Activity in Feed (Dashboard)

**Location:** `components/dashboard/content.tsx` — Recent Activity section

**Trigger:** Auto-included in activity list

**Behavior:**
1. Shows as regular activity item with AI-specific icon (`Sparkles` instead of `CheckCircle2`)
2. No special animation beyond standard `slideInFromLeft`
3. Content: "AI analyzed Q4 performance metrics" with timestamp

---

## AI Loading States

### Skeleton Loading

```tsx
<div className="space-y-3">
  <Skeleton className="h-4 w-[250px] bg-violet-100 dark:bg-violet-900/20" />
  <Skeleton className="h-4 w-[200px] bg-violet-100 dark:bg-violet-900/20" />
  <Skeleton className="h-4 w-[220px] bg-violet-100 dark:bg-violet-900/20" />
</div>
```

| Property | Value |
|----------|-------|
| Color | `bg-violet-100` (light) / `bg-violet-900/20` (dark) |
| Animation | `animate-pulse` (standard Tailwind) |
| Width | Varies (250px, 200px, 220px) |
| Height | 16px (h-4) |

### Spinner/Progress

Not implemented in prototype. Recommended pattern:

```tsx
<div className="flex items-center gap-2 text-violet-500">
  <RefreshCw className="h-4 w-4 animate-spin" />
  <span className="text-sm">AI is thinking...</span>
</div>
```

---

## AI Animations

### Pulse Animation (Badges)

```tsx
animate={{ scale: [1, 1.15, 1] }}
transition={{ duration: 2, repeat: Infinity }}
```

Used for: "New" badge on AI Insights card

### Glow Animation (AI Badge)

```tsx
className="shadow-[0_0_8px_rgba(139,92,246,0.3)] animate-pulse"
```

Used for: AI badge on client table rows

### Slide In (Insights)

```tsx
initial={{ opacity: 0, x: 20 }}
animate={{ opacity: 1, x: 0 }}
transition={{ delay: index * 0.15 }}
```

Used for: Individual insight lines in AI Insights card

### Stagger (AI Sort)

```tsx
variants={staggerContainer}
// Each item: variants={listItemVariants}
```

Used for: Project list reordering after AI Sort

---

## AI Copy Guidelines

### Do's

| Principle | Example |
|-----------|---------|
| Be specific | "Task velocity up 23% this week" |
| Be actionable | "3 at-risk projects need attention" |
| Be confident | "AI analyzed Q4 performance metrics" |
| Be transparent | "Re-generate" (not "Ask AI again") |
| Use present tense | "Revenue trending upward" |

### Don'ts

| Anti-pattern | Why |
|-------------|-----|
| "AI is thinking..." (too vague) | Be specific about what's happening |
| "Smart analysis" (buzzwordy) | Be concrete |
| "AI powered insights!!" (aggressive) | Subtle branding, not salesy |
| "Click to let AI help" (patronizing) | Let the feature speak for itself |
| Hide AI behind paywalls | AI is a core feature, not premium |

### Badge Text

- Short: "AI" (2 characters max)
- Context: "AI Insights", "AI Sort"
- Never: "AI Powered", "AI Enabled", "Smart"

---

## AI State Management

### Current Implementation

All AI features are **client-side simulations** — no actual AI API calls.

| Feature | State | API Call |
|---------|-------|----------|
| AI Insights | `useState` + `useEffect` + timeout | None |
| AI Sort | `useState` toggle | None |
| AI Badge | Static from data | None |

### Production Requirements

1. **Loading states** must be implemented before real API integration
2. **Error handling** for failed AI requests (show fallback content)
3. **Optimistic updates** for immediate feedback
4. **Caching** for AI-generated content (avoid re-generating on every visit)
5. **Rate limiting** to prevent abuse

---

## AI Accessibility

### Current Issues

1. AI badges have no `aria-label`
2. AI Insights card has no semantic structure
3. No live region for AI-generated content updates
4. Pulse animation may be distracting for motion-sensitive users

### Recommendations

```tsx
// Badge
<Badge aria-label="AI-generated insight available">AI</Badge>

// Insights card
<section aria-label="AI Insights" role="region">
  <h3>AI Insights</h3>
  <ul role="list">
    <li aria-live="polite">Task velocity up 23% this week</li>
  </ul>
</section>

// Respect reduced motion
const prefersReducedMotion = useReducedMotion()
// Conditionally disable pulse/glow animations
```

---

## Future AI Features (Roadmap)

| Feature | Status | Priority |
|---------|--------|----------|
| AI task prioritization | Not implemented | High |
| AI project risk assessment | Not implemented | High |
| AI client churn prediction | Not implemented | Medium |
| AI content generation | Not implemented | Medium |
| AI scheduling assistant | Not implemented | Low |
| AI code review | Not implemented | Low |
| Natural language commands | Not implemented | Low |
