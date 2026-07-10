# AI Agency OS UI Guidelines

Version: 1.0
Last Updated: 2026-07-11
Status: Active

---

# Purpose

These guidelines define the visual language of AI Agency OS.

Every new UI should feel like it belongs to the same application.

Never create inconsistent interfaces.

---

# Design Philosophy

Our UI should be:

- Clean
- Minimal
- Modern
- Professional
- Fast
- Accessible

Inspiration:

- Linear
- Notion
- Vercel
- GitHub
- Cursor
- Slack

---

# Color System

Primary

Blue

Success

Green

Warning

Amber

Danger

Red

Information

Sky

Neutral

Gray

Never introduce random colors.

---

# Border Radius

Use shadcn defaults.

Prefer:

rounded-lg

Avoid:

Fully rounded unless appropriate.

---

# Shadows

Prefer subtle shadows.

Avoid heavy elevation.

Cards should feel flat and modern.

---

# Spacing

Use Tailwind spacing scale.

Preferred spacing:

```
4
6
8
12
16
20
24
32
```

Avoid arbitrary values.

---

# Typography

Use clear hierarchy.

Page Title

Largest

Section Title

Medium

Body

Default

Helper Text

Small

Muted

---

# Icons

Always use:

lucide-react

Never mix icon libraries.

---

# Buttons

Primary

Main actions.

Secondary

Alternative actions.

Destructive

Delete actions.

Ghost

Toolbar actions.

Icon Button

Compact actions only.

---

# Forms

Always use shadcn Form components.

Every form should include:

- Labels
- Placeholder
- Validation
- Error message
- Success feedback

---

# Tables

Use for structured data.

Every table should support:

- Search
- Sorting
- Empty state
- Loading state

Pagination when needed.

---

# Cards

Cards should include:

- Title
- Description
- Actions
- Status

Maintain consistent padding.

---

# Modals

Use for:

- Create
- Edit
- Confirm

Never overload modals.

---

# Drawers

Use drawers for:

- Viewing details
- Quick editing
- Preview

Avoid full page navigation when a drawer provides a better UX.

---

# Navigation

Sidebar:

Primary navigation only.

Top Bar:

Contextual actions.

Breadcrumbs:

For deep pages.

---

# Empty States

Every page should provide:

- Illustration or icon
- Helpful message
- Call-to-action

---

# Loading States

Always provide:

- Skeletons
- Spinner only when necessary

Avoid blank pages.

---

# Error States

Display:

- Friendly message
- Retry button

Never expose technical details.

---

# Toasts

Show toast notifications for:

- Create
- Update
- Delete
- Success
- Failure

Avoid excessive notifications.

---

# Search

Search should be:

- Fast
- Debounced
- Keyboard friendly

Support Cmd/Ctrl + K where appropriate.

---

# Responsive Design

Desktop first.

Support:

- Mobile
- Tablet
- Desktop

No horizontal scrolling.

---

# Accessibility

Every UI must support:

- Keyboard navigation
- Focus indicators
- ARIA labels
- Screen readers

---

# Dark Mode

Dark mode must be fully supported.

Never hardcode colors.

Use semantic Tailwind classes.

---

# Animations

Keep animations subtle.

Use:

- Fade
- Scale
- Slide

Avoid excessive motion.

---

# Consistency

Every new feature should reuse:

- Existing cards
- Existing forms
- Existing dialogs
- Existing tables
- Existing drawers

Never redesign an existing pattern.

---

# AI Instructions

Before creating UI:

1. Search for an existing component.
2. Reuse layouts whenever possible.
3. Maintain consistent spacing.
4. Follow the established design language.
5. Prefer drawers over separate pages for quick interactions.
6. Keep interfaces clean and uncluttered.
7. Optimize for speed and usability.

---

# Definition of Good UI

Good UI is:

- Consistent
- Fast
- Accessible
- Responsive
- Minimal
- Predictable
- Professional