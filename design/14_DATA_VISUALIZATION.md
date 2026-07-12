# 14 — Data Visualization

Charts, graphs, and visual data representation patterns for AI Agency OS.

---

## Chart Library

**Recharts** (`recharts` v2.15) — the only charting library. No exceptions.

### Installation

Already installed in the project. Check `package.json` before adding any new charting libraries.

---

## Chart Types Used

### 1. Area Chart (Revenue Dashboard)

**File:** `components/dashboard/content.tsx`

```tsx
<AreaChart data={revenueData}>
  <defs>
    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#171717" stopOpacity={0.05} />
      <stop offset="95%" stopColor="#171717" stopOpacity={0} />
    </linearGradient>
  </defs>
  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
  <XAxis dataKey="name" ... />
  <YAxis ... />
  <Tooltip ... />
  <Area
    type="monotone"
    dataKey="revenue"
    stroke="#171717"
    strokeWidth={2}
    fillOpacity={1}
    fill="url(#colorRevenue)"
  />
</AreaChart>
```

### Dark Mode

```tsx
// In dark mode (detected via useTheme)
<linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
  <stop offset="5%" stopColor="#fafafa" stopOpacity={0.1} />
  <stop offset="95%" stopColor="#fafafa" stopOpacity={0} />
</linearGradient>
<CartesianGrid stroke="#2a2a2a" />
```

---

## Color Palette for Charts

| Context | Light Mode | Dark Mode |
|---------|-----------|-----------|
| Primary data | `#171717` (neutral-900) | `#fafafa` (neutral-50) |
| Secondary data | `#6b7280` (gray-500) | `#9ca3af` (gray-400) |
| Success | `#10b981` (emerald-500) | `#10b981` (emerald-500) |
| Warning | `#f59e0b` (amber-500) | `#f59e0b` (amber-500) |
| Danger | `#f43f5e` (rose-500) | `#f43f5e` (rose-500) |
| Info | `#3b82f6` (blue-500) | `#3b82f6` (blue-500) |

### Gradient Fills

- Light: `#171717` at 5% opacity → 0% opacity
- Dark: `#fafafa` at 10% opacity → 0% opacity
- Gradient is always vertical (top to bottom)

---

## Axis Styling

### XAxis

```tsx
<XAxis
  dataKey="name"
  axisLine={false}
  tickLine={false}
  tick={{ fontSize: 12, fill: "#a1a1aa" }}
  dy={10}
/>
```

| Property | Light | Dark |
|----------|-------|------|
| `axisLine` | `false` (hidden) | `false` |
| `tickLine` | `false` | `false` |
| `tick.fontSize` | 12px | 12px |
| `tick.fill` | `#a1a1aa` (zinc-400) | `#71717a` (zinc-500) |
| `dy` | 10px | 10px |

### YAxis

```tsx
<YAxis
  axisLine={false}
  tickLine={false}
  tick={{ fontSize: 12, fill: "#a1a1aa" }}
  dx={-10}
  tickFormatter={(value) => `$${value.toLocaleString()}`}
/>
```

| Property | Value |
|----------|-------|
| `axisLine` | `false` |
| `tickLine` | `false` |
| `tick.fontSize` | 12px |
| `tick.fill` | `#a1a1aa` / `#71717a` |
| `dx` | `-10` |
| `tickFormatter` | `$` prefix + `toLocaleString()` |

---

## Grid Styling

```tsx
<CartesianGrid
  strokeDasharray="3 3"
  stroke="#e5e7eb"
  vertical={false}
/>
```

| Property | Light | Dark |
|----------|-------|------|
| `strokeDasharray` | `"3 3"` | `"3 3"` |
| `stroke` | `#e5e7eb` (gray-200) | `#2a2a2a` |
| `vertical` | `false` (hidden) | `false` |

### Rules

1. **Horizontal only.** Vertical grid lines are always hidden.
2. **Subtle.** Grid is a guide, not a feature.
3. **Dashed.** Always `strokeDasharray="3 3"`.

---

## Tooltip Styling

```tsx
<Tooltip
  contentStyle={{
    backgroundColor: "hsl(var(--background))",
    border: "1px solid hsl(var(--border))",
    borderRadius: "8px",
    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
    padding: "12px",
    fontSize: "14px",
  }}
  itemStyle={{ color: "hsl(var(--foreground))" }}
  labelStyle={{ color: "hsl(var(--muted-foreground))" }}
/>
```

### Tooltip Properties

| Property | Value |
|----------|-------|
| `backgroundColor` | `var(--background)` (transparent in dark) |
| `border` | `1px solid var(--border)` |
| `borderRadius` | 8px |
| `boxShadow` | `0 4px 6px -1px rgb(0 0 0 / 0.1)` |
| `padding` | 12px |
| `fontSize` | 14px |
| `itemStyle.color` | `var(--foreground)` |
| `labelStyle.color` | `var(--muted-foreground)` |

### Tooltip Behavior

- Appears on hover
- Shows label + value
- Follows cursor

---

## Line Styling

| Property | Value |
|----------|-------|
| `type` | `"monotone"` |
| `strokeWidth` | 2px |
| `stroke` | `#171717` (light) / `#fafafa` (dark) |
| `dot` | Not shown (default) |
| `activeDot` | Not configured (uses Recharts default) |

### Rules

1. **Monotone curve.** Always `type="monotone"` for smooth curves.
2. **2px stroke.** Consistent across all charts.
3. **No dots.** Clean appearance without data point markers.
4. **Single series only.** The prototype only shows one data series (revenue).

---

## Number Formatting

### Currency

```tsx
const formatted = `$${value.toLocaleString()}`
```

- US locale with commas
- No decimal places
- Dollar sign prefix

### Percentages

```tsx
const formatted = `${value}%`
```

- No decimal places
- Percent sign suffix

### Duration

```tsx
const formatted = `${hours}h ${minutes}m`
```

- Space between unit and value

### Large Numbers

```tsx
const formatted = `${(value / 1000).toFixed(1)}k`
```

- K suffix for thousands
- M suffix for millions (not yet implemented)

---

## Responsive Charts

### Current Implementation

Charts have fixed dimensions:

```tsx
<ResponsiveContainer width="100%" height={250}>
  <AreaChart ...>
```

| Property | Value | Notes |
|----------|-------|-------|
| `width` | `"100%"` | Fills container |
| `height` | 250px | Fixed height |

### Container Behavior

- Chart fills available width (`max-w-[1400px]`)
- Height is fixed at 250px on all breakpoints
- No minimum width enforced

### Recommended for Production

```tsx
// Mobile: smaller height
<ResponsiveContainer width="100%" height={200}>

// Desktop: standard height
<ResponsiveContainer width="100%" height={250}>
```

---

## Chart Data Structure

### Revenue Data

```tsx
const revenueData = [
  { name: "Jan", revenue: 4200 },
  { name: "Feb", revenue: 3800 },
  { name: "Mar", revenue: 5100 },
  { name: "Apr", revenue: 4700 },
  { name: "May", revenue: 6200 },
  { name: "Jun", revenue: 5800 },
  { name: "Jul", revenue: 7100 },
]
```

| Field | Type | Format |
|-------|------|--------|
| `name` | `string` | Month abbreviation (3 letters) |
| `revenue` | `number` | Dollar amount (no decimals) |

### Rules

1. **Sorted chronologically.** Jan → Dec.
2. **No null values.** Every month must have a value.
3. **Consistent units.** All values in same currency.
4. **12 months max.** One year of data.

---

## Metric Cards

### Revenue Hero Card

| Property | Value |
|----------|-------|
| Label | "Monthly Recurring Revenue" |
| Value | `$7,100` |
| Delta | `+18.2%` (green arrow up) |
| Period | "vs last month" |
| Icon | `TrendingUp` (14px, emerald-500) |
| Background | `bg-emerald-500/10` |
| Text | `text-emerald-600 dark:text-emerald-400` |

### Delta Formatting

```tsx
<span className="text-emerald-600 font-medium flex items-center gap-1">
  <TrendingUp className="h-3.5 w-3.5" />
  +18.2%
</span>
```

| Property | Value |
|----------|-------|
| Sign | `+` prefix for positive |
| Precision | 1 decimal place |
| Suffix | `%` |
| Color | `text-emerald-600` (positive) / `text-rose-500` (negative) |
| Icon | `TrendingUp` (positive) / `ArrowDownRight` (negative) |

---

## Empty States

### Chart Empty State

Not implemented in prototype. Recommended pattern:

```tsx
<div className="flex items-center justify-center h-[250px] text-muted-foreground">
  <BarChart3 className="h-8 w-8 mb-2 opacity-50" />
  <p className="text-sm">No data available</p>
</div>
```

---

## Accessibility

### Current Implementation

- Charts are rendered as SVG
- No ARIA labels on chart elements
- Tooltips provide text alternatives

### Recommended for Production

1. Add `role="img"` and `aria-label` to chart containers
2. Provide text summary of chart data for screen readers
3. Ensure sufficient color contrast (4.5:1 for text, 3:1 for graphics)
4. Don't rely solely on color to convey information
5. Add keyboard navigation for tooltips

---

## Future Considerations

| Feature | Status | Priority |
|---------|--------|----------|
| Bar charts | Not implemented | Low |
| Pie/donut charts | Not implemented | Low |
| Multi-series charts | Not implemented | Medium |
| Interactive legends | Not implemented | Medium |
| Drill-down | Not implemented | High |
| Real-time updates | Not implemented | Medium |
| Export chart as image | Not implemented | Low |
| Time range selector | Not implemented | High |
