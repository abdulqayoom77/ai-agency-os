# 09 — Sidebar Patterns

Version: 1.0
Last Updated: 2026-07-12
Status: Active

---

Complete specification for the sidebar navigation. This document defines every visual detail, interaction state, and animation behavior.

---

## Overview

The sidebar is the primary navigation element. It must feel:

- **Refined** — Not a generic admin template sidebar.
- **Responsive** — Smooth collapse/expand with spring physics.
- **Distinctive** — Visually memorable, not just functional.
- **Consistent** — Every nav item follows the same pattern.

## Dimensions

| State | Width | Animation |
|-------|-------|-----------|
| Expanded | 256px (16rem) | N/A (default) |
| Collapsed | 64px (4rem) | Spring: stiffness 400, damping 35 |
| Mobile | 288px (18rem) | Sheet slide-in |

### Rules

- **Desktop:** Sidebar is always visible, toggleable via button or Cmd+B.
- **Mobile:** Sidebar is hidden by default, opens as a Sheet overlay.
- **Collapsed state** shows only icons (no text labels).
- **Never auto-collapse** — user controls the state.

## Structure (Redesigned — v2.0)

`
+----------------------------------+
| [logo] AI Agency OS ▾           |  <- Workspace switcher (h-14)
+----------------------------------+
|                                  |
| WORKSPACE                        |  <- Section label (subtle, refined)
|   [pill] Dashboard        G D    |  <- Nav item with keyboard hint
|     Clients                G C   |
|     Projects                     |
|     Tasks                        |
|                                  |
| INTELLIGENCE                     |  <- Section label
|     AI Assistant           G A   |
|                                  |
+----------------------------------+
|     Settings                     |  <- Bottom nav
+----------------------------------+
| [Avatar] Abdul Qayoom      ▴    |  <- User profile (premium)
|          abdul@agency.com        |
+----------------------------------+
`

### What Changed (v2.0)

1. **Workspace switcher** — Logo now has a dropdown chevron, suggesting workspace switching capability
2. **Keyboard shortcut hints** — Nav items show `G D`, `G C`, `G A` shortcuts on hover
3. **Refined section labels** — Subtler, more spaced out, less template-like
4. **Premium user section** — Added Billing and Notifications to dropdown, cleaner spacing
5. **Better collapse** — Logo icon is slightly smaller (size-8 vs size-9), more refined

## Logo Area (Redesigned — v2.0)

### Dimensions

- Height: h-14 (56px)
- Padding: p-4 (16px horizontal)
- Border-bottom: border-b border-sidebar-border

### Elements

```
+----------------------------------+
| [logo] AI Agency OS ▾           |
+----------------------------------+
```

### Logo Icon

- Size: 32px x 32px (size-8)
- Border-radius: rounded-lg (8px)
- Background: bg-gradient-to-br from-[#6366f1] to-[#8b5cf6]
- Text: "AI" in white, font-bold, text-xs
- Online indicator: h-2 w-2 rounded-full bg-emerald-500
- Indicator position: absolute -bottom-0.5 -right-0.5
- Shadow: shadow-md shadow-primary/20 (subtle depth)

### Brand Text

- Font: text-[13px] font-semibold
- Color: text-sidebar-foreground
- Truncate: truncate (single line)
- Hidden when collapsed: group-data-[collapsible=icon]:hidden

### Dropdown Chevron

- Icon: ChevronDownIcon
- Size: size-3
- Color: text-muted-foreground/40
- Hidden when collapsed: group-data-[collapsible=icon]:hidden
- Purpose: Suggests workspace switching capability (future feature)

### Rules

- **Logo is always visible** — even when collapsed.
- **Brand text hides** when collapsed (icon-only mode).
- **Chevron hides** when collapsed.
- **Logo links to /dashboard** on click.
- **Workspace switcher** is visual only for now — clicking does nothing.

## Section Labels

### Pattern

`	sx
<span className="px-2 pb-1 text-[10px] font-semibold tracking-[0.08em] text-muted-foreground/60 uppercase group-data-[collapsible=icon]:hidden">
  WORKSPACE
</span>
`

### Rules

- **Font:** text-[10px] font-semibold
- **Tracking:** tracking-[0.08em] (wide)
- **Color:** text-muted-foreground/60 (subdued)
- **Transform:** uppercase
- **Hidden when collapsed:** group-data-[collapsible=icon]:hidden
- **Replaced by** h-px bg-border dividers when collapsed

### Section Groups

| Section | Items | Purpose |
|---------|-------|---------|
| WORKSPACE | Dashboard, Clients, Projects, Tasks | Core product navigation |
| INTELLIGENCE | AI Assistant | AI features |

## Nav Items

### Pattern

`	sx
<SidebarMenuItem>
  <SidebarMenuButton
    isActive={isActive}
    tooltip={item.label}
    render={<Link href={item.href} />}
  >
    <item.icon />
    <span>{item.label}</span>
  </SidebarMenuButton>
</SidebarMenuItem>
`

### Dimensions

- Height: h-8 (32px) for default size
- Padding: px-2 py-2 (8px horizontal, 8px vertical)
- Border-radius: rounded-md (6px)
- Icon size: 18px (h-[18px] w-[18px])

### States

#### Default

`	sx
className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
`

- **Text color:** text-sidebar-foreground
- **Icon color:** text-muted-foreground (inherited)
- **Background:** transparent
- **Hover:** bg-sidebar-accent, text becomes brighter

#### Active

`	sx
className="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
`

- **Text color:** text-sidebar-accent-foreground (brighter)
- **Font weight:** font-medium (500)
- **Background:** bg-sidebar-accent (subtle highlight)
- **Indicator:** Animated pill behind the item

#### Active Indicator (Animated Pill)

`	sx
<motion.div
  layoutId="sidebar-active"
  className="absolute inset-0 rounded-md bg-sidebar-accent"
  transition={{ type: "spring", stiffness: 400, damping: 35 }}
/>
`

- **Uses Framer Motion layoutId** for smooth cross-page transitions.
- **Background:** bg-sidebar-accent (subtle highlight)
- **Border-radius:** rounded-md (matches nav item)
- **Spring physics:** stiffness 400, damping 35 (crisp, responsive)

#### Disabled (Coming Soon)

`	sx
className="cursor-not-allowed opacity-50"
`

- **Cursor:** cursor-not-allowed
- **Opacity:** 50%
- **No hover effects**
- **Tooltip** shows "Coming soon"

#### Hover

- **Duration:** 150ms (fast)
- **Properties:** background-color, text-color
- **Easing:** ease-out

### Icon Treatment

- **Default:** text-muted-foreground (inherited from parent)
- **Hover:** text-sidebar-accent-foreground (brighter)
- **Active:** text-sidebar-accent-foreground (brighter)
- **Size:** 18px (h-[18px] w-[18px])
- **Stroke width:** 1.75 (normal)

### Text Treatment

- **Font size:** text-sm (14px)
- **Font weight:** font-normal (400) default, font-medium (500) when active
- **Truncate:** truncate (single line, ellipsis)
- **Hidden when collapsed:** group-data-[collapsible=icon]:hidden

### Keyboard Shortcuts

Nav items show keyboard hints on hover:

```tsx
{kbd && (
  <kbd className="ml-auto rounded border border-border/40 bg-background/50 px-1 py-0.5 text-[9px] font-medium text-muted-foreground/40 opacity-0 transition-opacity group-hover/menu-button:opacity-100 group-data-[collapsible=icon]:hidden">
    {item.shortcut}
  </kbd>
)}
```

- **Hidden by default** — only shown on hover when sidebar is expanded.
- **Font:** text-[9px] font-medium
- **Color:** text-muted-foreground/40 (very subdued)
- **Border:** border-border/40 (subtle)
- **Background:** bg-background/50 (semi-transparent)

### Current Shortcuts

| Nav Item | Shortcut | Command |
|----------|----------|---------|
| Dashboard | `G D` | Go to Dashboard |
| Clients | `G C` | Go to Clients |
| AI Assistant | `G A` | Go to AI |

### Rules

- Shortcuts are only shown for active (non-disabled) nav items.
- Shortcuts use the `G` prefix (Go to) followed by a single letter.
- Shortcuts are hidden when sidebar is collapsed.
- Shortcuts fade in on hover with 150ms transition.

## User Profile (Redesigned — v2.0)

### Pattern

```tsx
<SidebarMenuItem>
  <DropdownMenu>
    <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
      <Avatar>
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
        <span className="truncate font-medium">{name}</span>
        <span className="truncate text-[11px] text-muted-foreground/50">{email}</span>
      </div>
      <ChevronUpIcon className="ml-auto size-3.5 group-data-[collapsible=icon]:hidden" />
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      {/* Profile, Billing, Notifications, Settings, Sign Out */}
    </DropdownMenuContent>
  </DropdownMenu>
</SidebarMenuItem>
```

### Dimensions

- Height: h-12 (48px) via size="lg"
- Padding: p-2 (8px)

### Elements

| Element | Size | Notes |
|---------|------|-------|
| Avatar | 32px (size-8) | Gradient fallback with initials, ring-2 ring-sidebar-accent |
| Name | text-sm font-medium | Truncated |
| Email | text-[11px] text-muted-foreground/50 | Truncated (smaller than before) |
| Chevron | size-3.5 | Hidden when collapsed (slightly smaller) |

### Dropdown Menu Items

| Item | Icon | Notes |
|------|------|-------|
| Profile | UserIcon | Standard |
| Billing | CreditCardIcon | NEW |
| Notifications | BellIcon | NEW |
| Settings | SettingsIcon | Standard |
| Sign Out | LogOutIcon | Destructive variant |

### Rules

- **Avatar shows initials** — no placeholder images.
- **Gradient background** on avatar fallback.
- **Name and email hide** when collapsed (avatar only).
- **Chevron hides** when collapsed.
- **Click opens dropdown** with Profile, Billing, Notifications, Settings, Sign Out.
- **Email text is smaller** (text-[11px]) to reduce visual weight.

## Collapse Behavior

### Toggle Button

- **Position:** Top-right of sidebar, visible on hover.
- **Icon:** ChevronLeft (expanded) / ChevronRight (collapsed).
- **Size:** size-4
- **Color:** text-muted-foreground
- **Visibility:** opacity-0 group-hover:opacity-100

### Content Changes

| Element | Expanded | Collapsed |
|---------|----------|-----------|
| Logo icon | Visible | Visible |
| Brand text | Visible | Hidden |
| Section labels | Visible | Hidden (dividers instead) |
| Nav text | Visible | Hidden |
| Nav icons | Visible | Visible |
| User name/email | Visible | Hidden |
| User avatar | Visible | Visible |
| Chevron icon | Visible | Hidden |
| Notification badge | Visible | Hidden |

### Animation

- **Width:** Spring animation (stiffness 400, damping 35)
- **Content:** Fade transition (150ms)
- **Total duration:** ~200ms

## Mobile Behavior

### Sheet Overlay

- **Width:** 288px (18rem)
- **Position:** Left side
- **Backdrop:** bg-black/60 backdrop-blur-sm
- **Animation:** Slide-in from left (300ms, spring easing)

### Trigger

- **Hamburger button** in TopNav (visible on mobile only)
- **Icon:** PanelLeftIcon
- **Size:** size-4

## Accessibility

### Focus Management

- **Tab order:** Logo -> Section labels -> Nav items -> User profile
- **Focus ring:** focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
- **Focus visible:** Only via keyboard (not mouse clicks)

### ARIA

- **Navigation:** Use nav element with aria-label="Main navigation"
- **Active item:** Use aria-current="page" on active nav link
- **Collapsed state:** Use aria-expanded="false" on toggle button
- **Tooltips:** Provide tooltip text for collapsed state

### Keyboard

- **Cmd+B / Ctrl+B:** Toggle sidebar collapse
- **Escape:** Close mobile sidebar (if open)
- **Tab:** Navigate through nav items
- **Enter/Space:** Activate nav item

## Visual Refinements (Premium Feel)

### What Makes It Premium

1. **Animated active indicator** — Not just a background color change. A smooth, spring-animated pill that moves between items.
2. **Subtle section labels** — Not bold headers. Subdued, uppercase, wide-tracked labels that feel intentional.
3. **Smooth collapse** — Spring physics, not linear interpolation.
4. **Hover state feedback** — Background color shifts with 150ms transition.
5. **Icon consistency** — All icons are 18px, same stroke width, same color behavior.
6. **User profile polish** — Gradient avatar, truncated text, clean dropdown.

### What Makes It Generic (Avoid)

1. **Bold section headers** — Don't use font-bold or large text for section labels.
2. **Bright backgrounds** — Don't use solid colored backgrounds for nav items.
3. **Rigid animations** — Don't use linear easing for sidebar interactions.
4. **Cluttered layout** — Don't add badges, notifications, or extra elements to every nav item.
5. **Inconsistent spacing** — Don't mix padding sizes between nav items.

## Component Implementation

### Files

| File | Purpose |
|------|---------|
| src/components/layout/sidebar.tsx | Sidebar composition |
| src/components/layout/nav-item.tsx | Individual nav item |
| src/components/layout/logo.tsx | Logo + brand name |
| src/components/layout/user-menu.tsx | User profile + dropdown |
| src/components/ui/sidebar.tsx | Base sidebar primitives |

### Dependencies

- **Framer Motion** — For layoutId animations (active indicator).
- **@base-ui/react** — For tooltip, dropdown menu primitives.
- **Lucide React** — For all icons.
- **Next.js Link** — For navigation.

### Patterns to Reuse

- **Animated pill** — Use layoutId="sidebar-active" for any animated indicator.
- **Collapse behavior** — Use group-data-[collapsible=icon]:hidden for hide-on-collapse.
- **Hover visibility** — Use group-hover:opacity-100 for elements that appear on sidebar hover.
- **Spring animation** — Use stiffness: 400, damping: 35 for all sidebar animations.
