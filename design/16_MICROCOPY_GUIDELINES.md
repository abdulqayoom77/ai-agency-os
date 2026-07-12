# 16 — Microcopy Guidelines

Voice, tone, and specific wording for every UI text element in AI Agency OS.

---

## Voice & Tone

### Brand Voice

**Professional but human.** We write like a knowledgeable colleague — clear, direct, and helpful. Not corporate, not casual.

| Trait | Description | Example |
|-------|-------------|---------|
| Clear | No jargon, no ambiguity | "Add a new client" not "Create client entity" |
| Direct | Say what needs doing | "Add your first client to get started" |
| Helpful | Guide, don't lecture | "This will appear in your dashboard" |
| Confident | No hedging | "Client added" not "Client has been added" |
| Concise | Respect attention | 5 words max for most UI text |

### Tone Scale

| Context | Tone | Example |
|---------|------|---------|
| Navigation | Neutral | "Clients", "Projects", "Tasks" |
| Actions | Direct | "Add Client", "New Project" |
| Status | Factual | "In progress", "Completed" |
| Empty states | Encouraging | "No clients yet" |
| Errors | Calm, specific | "Email already in use" |
| AI features | Confident | "AI Insights", "Task velocity up 23%" |
| Onboarding | Warm, brief | "Welcome back, Abdul" |

---

## Navigation Labels

### Sidebar

| Element | Text | Notes |
|---------|------|-------|
| App name | "Agent OS" | Two words, capitalize both |
| Nav: Dashboard | "Dashboard" | |
| Nav: Clients | "Clients" | Plural, not "Client Management" |
| Nav: Projects | "Projects" | Plural |
| Nav: Tasks | "Tasks" | Plural |
| Nav: Finance | "Finance" | Not "Financial" or "Billing" |
| Action: Notifications | "Notifications" | Not "Alerts" |
| Action: Settings | "Settings" | Not "Preferences" or "Configuration" |
| Action: Sign out | "Log Out" | Two words, verb + noun |

### Breadcrumbs

| Context | Text |
|---------|------|
| Dashboard | "Dashboard" |
| Clients list | "Clients" |
| Clients detail | "Client name" (dynamic) |
| Projects list | "Projects" |
| Tasks | "Tasks" |
| Finance | "Finance" |
| Settings | "Settings" |

---

## Page Titles

| Page | Title | Subtitle |
|------|-------|----------|
| Dashboard | "Dashboard" | "Overview of your agency's performance" |
| Clients | "Clients" | "Manage your client relationships" |
| Projects | "Projects" | "Track all agency projects" |
| Tasks | "Tasks" | "Manage tasks across all projects" |
| Finance | "Finance" | "Track revenue and expenses" |
| Settings | "Settings" | "Manage your account preferences" |

### Rules

- Title: `text-2xl font-bold text-foreground`
- Subtitle: `text-muted-foreground`
- No period at end of subtitle
- Title is noun, not verb ("Clients" not "Manage Clients")

---

## Button Labels

### Primary Actions

| Context | Label | Icon |
|---------|-------|------|
| Add new item | "Add Client" / "New Project" / "New Task" | `Plus` |
| Submit form | "Sign In" / "Create Account" / "Reset Password" | `ArrowRight` |
| Save changes | "Save" | None |
| Delete | "Delete" | None (destructive variant) |

### Secondary Actions

| Context | Label | Icon |
|---------|-------|------|
| View all | "View All" | `ArrowRight` |
| Re-generate | "Re-generate" | `RefreshCw` |
| AI Sort | "AI Sort" | `Sparkles` |
| Back | "Back to Login" | `ArrowLeft` |

### Rules

1. **Verb + Noun** pattern: "Add Client", not "Client Add"
2. **Sentence case** for multi-word: "View All", "New Task"
3. **Max 3 words** for button labels
4. **No ellipsis** for loading states (use spinner instead)
5. **No "please"** — direct and confident

---

## Form Labels

### Input Labels

| Field | Label | Placeholder |
|-------|-------|-------------|
| Email | "Email" | "you@company.com" |
| Password | "Password" | "Enter your password" |
| First name | "First name" | "First name" |
| Last name | "Last name" | "Last name" |
| Company | "Company name" | "Acme Inc." |
| Phone | "Phone" | "+1 (555) 000-0000" |
| Role | "Role" | "Select role" |
| Search | (no label) | "Filter clients..." |

### Rules

1. **No colon** after label: "Email" not "Email:"
2. **Sentence case**: "First name" not "First Name"
3. **Descriptive placeholder**: "you@company.com" not "Email"
4. **Help text below**: Brief, one line max
5. **Required indicator**: `(Required)` or `*` suffix (not consistent in prototype)

---

## Status Labels

### Project Status

| Status | Label | Color |
|--------|-------|-------|
| Active | "In progress" | `bg-blue-100 text-blue-700` |
| Completed | "Completed" | `bg-emerald-100 text-emerald-700` |
| On Hold | "On Hold" | `bg-amber-100 text-amber-700` |
| Cancelled | "Cancelled" | `bg-rose-100 text-rose-700` |

### Task Status

| Status | Label | Color |
|--------|-------|-------|
| To Do | "To Do" | `bg-muted text-muted-foreground` |
| In Progress | "In progress" | `bg-blue-100 text-blue-700` |
| Review | "In Review" | `bg-amber-100 text-amber-700` |
| Done | "Done" | `bg-emerald-100 text-emerald-700` |

### Priority

| Priority | Label | Color |
|----------|-------|-------|
| High | "High" | `bg-rose-100 text-rose-700` |
| Medium | "Medium" | `bg-amber-100 text-amber-700` |
| Low | "Low" | `bg-emerald-100 text-emerald-700` |

### Rules

1. **Sentence case**: "In progress" not "In Progress"
2. **Two words max**: Keep badges compact
3. **No icons** in status badges (icons are for actions/sections)
4. **Consistent colors**: Same status = same color everywhere

---

## Empty States

| Context | Title | Description | Action |
|---------|-------|-------------|--------|
| Clients (no clients) | "No clients yet" | "Add your first client to get started with managing your agency relationships." | "Add Client" |
| Projects (no projects) | "No projects yet" | "Create your first project to start tracking progress and managing tasks." | "New Project" |
| Tasks (no tasks) | "No tasks yet" | "Create tasks to track work across your projects." | "New Task" |
| Search (no results) | "No results found" | "Try adjusting your search terms." | (none) |

### Rules

1. **Title is short**: 3-4 words
2. **Description is one sentence**: Explain what and why
3. **Action is clear**: What to do next
4. **No blame**: "No clients yet" not "You haven't added any clients"

---

## Error Messages

| Error | Title | Description |
|-------|-------|-------------|
| Invalid email | "Invalid email" | "Please enter a valid email address." |
| Password too short | "Password too short" | "Password must be at least 8 characters." |
| Email already in use | "Email already in use" | "An account with this email already exists." |
| Wrong password | "Invalid credentials" | "The email or password you entered is incorrect." |
| Network error | "Connection lost" | "Please check your connection and try again." |
| Server error | "Something went wrong" | "We're working on fixing this. Please try again later." |
| Required field | "Required" | "This field is required." |

### Rules

1. **Be specific**: Tell user exactly what's wrong
2. **Be calm**: No exclamation marks, no blame
3. **Be helpful**: Tell user how to fix it
4. **Be brief**: One sentence max for description
5. **Use "Please"** only for requests, not errors

---

## Success Messages

| Action | Message |
|--------|---------|
| Client added | "Client added successfully" |
| Project created | "Project created" |
| Task completed | "Task marked as done" |
| Settings saved | "Settings saved" |
| Password reset | "Check your email for reset link" |

### Rules

1. **Past tense**: "Client added" not "Client has been added"
2. **No "successfully"** in most cases (keep it short)
3. **One line max**: Don't over-explain

---

## Time & Date

### Relative Time

| Condition | Text |
|-----------|------|
| < 1 minute | "Just now" |
| 1-59 minutes | "12 min ago" / "45 min ago" |
| 1-23 hours | "3h ago" / "18h ago" |
| 1-6 days | "2d ago" / "5d ago" |
| 7-29 days | "1w ago" / "3w ago" |
| 30+ days | "Nov 12, 2025" |

### Absolute Date

```
MMM DD, YYYY (e.g., "Nov 12, 2025")
```

### Time

```
h:mm AM/PM (e.g., "2:30 PM")
```

### Rules

1. **Relative for recent**: "2h ago" for actions
2. **Absolute for deadlines**: "Nov 12, 2025" for due dates
3. **No "ago" in absolute**: "Due Nov 12" not "Due Nov 12, 2025 ago"

---

## Numbers & Currency

### Currency

```
$1,234 (no decimals)
$12,345
$1,234,567
```

### Percentages

```
18.2% (one decimal)
92%
0%
```

### Large Numbers

```
1,234 (with commas)
12.3k (with k suffix)
1.2M (with M suffix)
```

### Rules

1. **Commas for thousands**: "1,234" not "1234"
2. **Dollar sign prefix**: "$1,234"
3. **No decimals for whole numbers**: "18%" not "18.0%"
4. **One decimal for partial**: "18.2%"

---

## Consistent Phrasing

| Context | Use | Don't Use |
|---------|-----|-----------|
| Add new | "Add Client" / "New Project" | "Create Client" / "Add Project" |
| Remove | "Delete" / "Remove" | "Erase" / "Clear" |
| Edit | "Edit" | "Modify" / "Update" |
| View | "View" / "See" | "Open" / "Access" |
| Search | "Search" / "Filter" | "Find" / "Look up" |
| Save | "Save" | "Store" / "Persist" |
| Cancel | "Cancel" | "Abort" / "Discard" |
| Confirm | "Confirm" | "Accept" / "Agree" |
| Loading | (spinner, no text) | "Please wait..." / "Loading..." |
| Error | "Something went wrong" | "Error occurred" / "Fatal" |

---

## Abbreviations

| Full | Abbreviation | Context |
|------|-------------|---------|
| Number | `#` | Client #1234 |
| ID | `ID` | Project ID |
| etc. | — | Don't use |
| Approx. | ~ | ~$5,000 |
| Month names | Jan, Feb, Mar | Charts, dates |
| Status | Full words | "In progress" not "IP" |

---

## Grammar Rules

1. **Oxford comma**: Always use. "Design, development, and testing."
2. **Contractions**: Use in descriptions. "You're all set." "We'll notify you."
3. **Contractions**: Don't use in labels. "Add Client" not "Add Client"
4. **Active voice**: "Add your first client" not "Your first client can be added"
5. **Present tense**: "This will appear" not "This would appear"
6. **Second person**: "Your agency" not "The agency"
7. **No passive**: "Client added" not "Client was added"
