# 10 — Content Guidelines

Writing style, tone, and content rules for every text element in AI Agency OS.

---

## Tone of Voice

### Brand Personality

| Attribute | Expression | Example |
|-----------|-----------|---------|
| **Calm** | Short sentences. No urgency. No exclamation marks. | "3 tasks due today" not "You have 3 tasks due today!!" |
| **Confident** | Direct language. No hedging. | "Create project" not "Would you like to create a project?" |
| **Helpful** | Proactive, not passive. | "2 projects need attention" not "You may want to check your projects" |
| **Professional** | No slang. No jargon. No buzzwords. | "Revenue this month" not "MoM rev check" |
| **Human** | Conversational but not casual. Warm but not cute. | "Good morning" not "Hey there! 👋" |

### Reading Level

Target: **8th grade** (Flesch-Kincaid). Users should understand everything without re-reading.

---

## Button Labels

### Rules

1. **Use verb + noun.** Always tell the user what the button does.
2. **Start with a verb.** "Create", "Add", "Save", "Delete", "View".
3. **Be specific.** "Add Client" not "Add". "New Project" not "New".
4. **Keep under 4 words.** If longer, simplify the action.
5. **No nouns as buttons.** "Clients" is not a button label. "View Clients" is.
6. **Sentence case.** Capitalize first word only.

### Patterns

| Pattern | Examples |
|---------|---------|
| Create | Add Client, New Project, New Task, Create account |
| View | View all, Open in full view, Open AI Studio |
| Action | Send reset link, Sign in, Sign out |
| Destructive | Delete, Remove, Cancel subscription |
| Toggle | AI Sort |
| Navigation | Back to login, Back to Clients |
| Confirmation | Got it, OK, Continue |

### Button States

| State | Text Pattern |
|-------|-------------|
| Default | Action label (e.g., "Add Client") |
| Loading | Gerund form (e.g., "Adding...", "Signing in...", "Creating account...", "Sending...") |
| Disabled | Same as default, visually dimmed |

---

## Page Titles

### Rules

1. **Noun-based.** "Clients", "Projects", "Tasks" — not "Client Management" or "Project Dashboard".
2. **Plural when listing.** "Clients" not "Client". "Projects" not "Project".
3. **Singular for detail.** "Website Redesign" not "Website Redesigns".
4. **No "My" prefix.** "Clients" not "My Clients". The user knows it's theirs.
5. **No icons in titles.** Icons go beside buttons, not in page titles.

---

## Subtitles / Descriptions

### Rules

1. **Show counts.** "{n} clients · {n} active" — always show the numbers.
2. **Use middle dot separator.** `·` (not `,` or `|`).
3. **Keep under 10 words.** The subtitle is a glance, not a paragraph.
4. **Lowercase after counts.** "24 clients · 18 active" not "24 Clients · 18 Active".

### Patterns

| Page | Subtitle |
|------|----------|
| Dashboard | (no subtitle — the metrics speak for themselves) |
| Clients | `{total} clients · {active} active` |
| Projects | `{total} projects · {active} active` |
| Tasks | `{total} tasks · {open} open` |

---

## Section Headers

### Rules

1. **Uppercase small caps.** `text-xs font-semibold uppercase tracking-wider`.
2. **Noun or gerund.** "Active", "Other", "Needs Attention", "Recent Activity".
3. **No articles.** "Active" not "The Active Projects". "Other" not "The Other Projects".
4. **Under 3 words.** If longer, simplify.

---

## Card Titles

### Rules

1. **Direct and specific.** "Revenue this month", "AI Insights", "Upcoming Deadlines".
2. **No titles for simple cards.** Metric cards skip titles — the label IS the title.
3. **Use sentence case.** "Needs Attention" not "NEEDS ATTENTION" (except section labels).

---

## Form Labels

### Rules

1. **Noun form.** "Name", "Email", "Password", "Project Name", "Due Date".
2. **Sentence case.** Capitalize first word only.
3. **No colons.** Labels don't need colons — spacing provides separation.
4. **Be specific when ambiguous.** "Project Name" not just "Name". "Email" not "Email Address" (unless context requires it).

---

## Placeholders

### Rules

1. **Example values, not instructions.** "Acme Corporation" not "Enter client name".
2. **Realistic data.** Use realistic names, emails, dates.
3. **No periods.** Placeholders don't end with periods.
4. **Gray text.** Always `text-muted-foreground` to distinguish from user input.

### Placeholder Patterns

| Field | Placeholder |
|-------|------------|
| Name | `John Doe`, `Acme Corporation` |
| Email | `you@company.com`, `contact@acme.com` |
| Phone | `+1 (555) 123-4567` |
| Password | `Enter your password`, `Create a strong password` |
| Project Name | `Website Redesign` |
| Description | `Brief description`, `Add details` |
| Client | `Acme Corporation`, `Select project` |
| Due Date | (date picker, no placeholder needed) |
| Search | `Filter {entities}...`, `Search anything...` |

---

## Error Messages

### Rules

1. **State what went wrong.** "Name is required" not "Error".
2. **State how to fix it.** "Please enter a valid email" — implied fix.
3. **Be specific.** "Email already exists" not "Something went wrong".
4. **Be kind.** No blame. No exclamation marks.
5. **Use sentence case.** "This field is required" not "This Field Is Required".

### Patterns

| Error | Message |
|-------|---------|
| Required field | `{Field} is required` |
| Invalid email | `Please enter a valid email address` |
| Password too short | `Password must be at least 8 characters` |
| Network error | `Something went wrong. Please try again.` |
| Not found | `No {entities} found` |

---

## Empty States

### Rules

1. **State the situation.** "No clients yet" — clear and direct.
2. **Explain what to do.** "Add your first client to get started."
3. **Provide an action.** CTA button: "Add Client".
4. **No illustrations in prototype.** Future: add subtle illustrations.

### Patterns

| Context | Title | Description | CTA |
|---------|-------|-------------|-----|
| Empty client list | No clients yet | Add your first client to get started. | Add Client |
| Empty project list | No projects yet | Create a project to start tracking work. | New Project |
| Empty task column | No tasks | (no description) | — |
| No search results | No results found | Try a different search term. | — |

---

## Loading Messages

### Rules

1. **Gerund form.** "Signing in...", "Creating account...", "Sending...".
2. **No periods.** Loading messages don't end with periods.
3. **Under 3 words.** Loading is transient — don't make users read.

---

## Success Messages

### Rules

1. **Confirm the action.** "Check your email" — tells the user what happened.
2. **Provide next step.** "We sent a reset link to {email}" — what to do next.
3. **Be specific.** Include the email address, the entity name, etc.
4. **No celebrations.** No "🎉 Success!" — just calm confirmation.

---

## Confirmation Dialogs

### Rules (Future)

1. **State what will happen.** "Delete this client? This action cannot be undone."
2. **Name the entity.** "Delete Acme Corporation?" — always include the name.
3. **Use destructive styling** for destructive confirmations.
4. **Default to safe action.** "Cancel" should be the default (highlighted) button.

---

## AI-Generated Content

### Rules

1. **Never show raw AI output.** Always format and clean before display.
2. **Use passive voice for attribution.** "Revenue trending 15% above forecast" not "AI says revenue is trending...".
3. **Be concise.** AI insights should be 1-2 sentences max.
4. **No confidence scores.** Never show "87% confident" — users don't need this.
5. **Use the Sparkles icon** to indicate AI-generated content.
6. **Violet tint** for AI content backgrounds (`bg-primary/10` or similar).

---

## Notifications

### Rules (Future)

1. **Action-based.** "{User} completed {task}" — subject + verb + object.
2. **Include entity name.** Always name the specific client, project, or task.
3. **Relative time.** "2h ago", "5h ago", "1d ago" — not absolute timestamps.
4. **Group by day.** "Today", "Yesterday", "This week".

---

## Date Formats

| Context | Format | Example |
|---------|--------|---------|
| Table columns | `MMM YYYY` | "Jan 2024" |
| Due dates | `MMM DD` | "Mar 15" |
| Relative time | `{n}{unit} ago` | "2h ago", "5h ago", "1d ago" |
| Full date | `MMMM DD, YYYY` | "July 12, 2026" |
| Auth greeting | `Day, Month DD` | "Tuesday, July 12" |

---

## Number Formats

| Context | Format | Example |
|---------|--------|---------|
| Revenue | `$XX,XXX` | "$48,520" |
| Revenue short | `$XX.XK` | "$48.5K" |
| Percentage | `XX%` | "75%", "94%" |
| Counts | Plain number | "12", "24" |
| Delta | `+X` or `-X` | "+3", "-2.1" |
| Task counts | `X/Y` | "18/24", "3/5" |

### Rules

1. **No leading zeros** for percentages. "75%" not "075%".
2. **One decimal max** for precise numbers. "32.5" not "32.50".
3. **Use `$` prefix** for all currency. "$48,520" not "48,520 USD".
4. **Use `font-mono`** for all numeric data in tables and metrics.

---

## Capitalization Rules

| Element | Rule | Example |
|---------|------|---------|
| Page titles | Sentence case | "Clients", "Project Details" |
| Button labels | Sentence case | "Add Client", "New Project" |
| Section labels | Uppercase | "ACTIVE", "OTHER", "WORKSPACE" |
| Form labels | Sentence case | "Project Name", "Due Date" |
| Nav items | Sentence case | "Dashboard", "Clients", "Settings" |
| Status badges | Sentence case | "Active", "In Progress", "In Review" |
| AI content | Sentence case | "Revenue trending 15% above forecast" |
| Error messages | Sentence case | "This field is required" |
| Empty states | Sentence case | "No clients yet" |

---

## Punctuation Rules

| Rule | Example |
|------|---------|
| No exclamation marks | "Client added" not "Client added!" |
| No periods in UI labels | "No tasks" not "No tasks." |
| Periods in descriptions | "We sent a reset link." (complete sentences) |
| No trailing punctuation in buttons | "Add Client" not "Add Client." |
| Apostrophes for contractions | "Don't have an account?" |
| No Oxford comma | "Clients, Projects, and Tasks" → "Clients, Projects and Tasks" |
