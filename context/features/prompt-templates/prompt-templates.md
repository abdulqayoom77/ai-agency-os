# Feature Specification

Version: v0.16.0
Status: Approved

---

# Prompt Templates

---

# Objective

Agencies repeatedly craft similar AI prompts for client work — content briefs, SEO audits, social media posts, ad copy, email sequences. Currently there's no centralized place to store, organize, and reuse these prompts.

Prompt Templates provides a reusable prompt library where agencies can create, categorize, and execute AI prompts with variable interpolation, turning one-time prompt writing into a scalable asset.

---

# User Story

As an agency user,

I want to save and reuse AI prompt templates with customizable variables,

So that I can standardize quality, save time, and scale AI-assisted workflows across projects and clients.

---

# Business Value

- Time savings: Eliminate re-writing similar prompts for every project
- Quality consistency: Standardized prompts ensure consistent AI output quality
- Knowledge capture: Best-performing prompts become reusable agency assets
- Scalability: New team members inherit proven prompt workflows
- Revenue potential: Premium prompt templates as a future marketplace feature

---

# Functional Requirements

- FR1: Create, read, update, delete prompt templates (CRUD)
- FR2: Each template has: name, description, content (with {{variables}}), category, tags
- FR3: Variable interpolation: detect `{{variable_name}}` placeholders and present a fill-in form before execution
- FR4: Execute prompts via Groq AI (fast inference, free tier) and view output inline
- FR5: Copy prompt content to clipboard
- FR6: Duplicate existing templates
- FR7: Search templates by name or content
- FR8: Filter by category and tags
- FR9: Sort by name, date created, date updated
- FR10: Template versioning — save execution history with input variables and AI output
- FR11: Pin favorite templates for quick access
- FR12: Pre-built starter templates (Content Brief, SEO Audit, Social Post, Email Sequence, Ad Copy)

---

# Non-Functional Requirements

Performance: Template list loads in < 200ms. Groq inference streams response in real-time (~100ms first token).
Security: API key stored server-side only. No AI provider keys exposed to client.
Accessibility: Keyboard navigable, screen reader friendly, proper ARIA labels.
Responsiveness: 1-2-3 column grid (mobile to desktop). Form usable on mobile.
Scalability: Support 1000+ templates per user without performance degradation.

---

# Technical Requirements

Database:
- New `PromptTemplate` model
- New `PromptExecution` model (execution history)

Server Actions:
- `src/lib/prompt-templates/actions.ts` — CRUD + execution actions
- `src/lib/ai/groq.ts` — Groq AI client (OpenAI-compatible API via Vercel AI SDK)

Packages:
- `ai` (Vercel AI SDK — recommended for Next.js streaming)
- `@ai-sdk/openai` (OpenAI-compatible adapter — works with Groq)

Environment Variables:
- `GROQ_API_KEY` — Groq API key (free tier: llama-3.3-70b-versatile, mixtral-8x7b-32768)

---

# UI Requirements

Pages:
- `/prompt-templates` — Template library with grid/list view
- `/prompt-templates/[id]` — Template detail + execution view

Components:
- `TemplateCard` — Grid card showing name, category, variable count, last used
- `TemplateGrid` — Responsive grid of TemplateCards
- `TemplateForm` — Create/edit form with content editor and variable preview
- `VariablePanel` — Dynamic form generated from detected `{{variables}}` in content
- `ExecutionPanel` — AI output display with streaming, copy, and save
- `CategoryFilter` — Filter chips by category
- `TagInput` — Multi-select tag input

Dialogs:
- Delete confirmation dialog
- Duplicate template dialog (with option to rename)
- Execution history drawer

Empty States:
- "No templates yet" with create prompt
- "No results" when search/filter yields nothing
- "No executions yet" for new templates

Loading States:
- Skeleton grid while fetching
- Streaming AI response indicator

Responsive: 1 col (mobile) → 2 col (tablet) → 3 col (desktop)

---

# Database Changes

New Tables:
```prisma
model PromptTemplate {
  id          String   @id @default(cuid())
  name        String
  description String?
  content     String   // Template content with {{variables}}
  category    String   @default("general")
  tags        String[] // Array of tag strings
  isPinned    Boolean  @default(false)
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  executions  PromptExecution[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([userId])
  @@index([category])
  @@index([createdAt])
}

model PromptExecution {
  id           String         @id @default(cuid())
  templateId   String
  template     PromptTemplate @relation(fields: [templateId], references: [id], onDelete: Cascade)
  variables    Json           // { "topic": "AI in healthcare", "tone": "professional" }
  prompt       String         // Final prompt after variable interpolation
  output       String         // AI response
  model        String         // "llama-3.3-70b-versatile" | "mixtral-8x7b-32768"
  tokensUsed   Int?
  userId       String
  user         User           @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt    DateTime       @default(now())

  @@index([templateId])
  @@index([userId])
  @@index([createdAt])
}
```

Modified Tables:
- `User` — Add `promptTemplates PromptTemplate[]` and `promptExecutions PromptExecution[]` relations

Indexes:
- `PromptTemplate`: userId, category, createdAt
- `PromptExecution`: templateId, userId, createdAt

Relationships:
- User 1:N PromptTemplate
- User 1:N PromptExecution
- PromptTemplate 1:N PromptExecution

Migrations Required: Yes — new tables + User relation update

---

# API / Server Actions

Shared:
- `executePrompt(templateId, variables)` — Interpolate variables, call AI, stream response
- `detectVariables(content)` — Parse `{{variable}}` placeholders from template content

Template Actions:
- `getTemplates(search?, category?, tag?)` — List user's templates with search/filter
- `getTemplate(id)` — Get single template with recent executions
- `createTemplate(data)` — Create new template
- `updateTemplate(id, data)` — Update template
- `deleteTemplate(id)` — Delete template + cascade executions
- `duplicateTemplate(id, newName?)` — Clone template
- `togglePin(id)` — Toggle pin status

Execution Actions:
- `getExecutions(templateId)` — Get execution history for a template
- `deleteExecution(id)` — Delete single execution

---

# Validation

```ts
// src/lib/validations/prompt-templates.ts
import { z } from "zod/v4"

export const createTemplateSchema = z.object({
  name: z.string().min(1).max(255),
  description: z.string().max(1000).optional(),
  content: z.string().min(10).max(50000),
  category: z.string().min(1).max(100),
  tags: z.array(z.string().max(50)).max(20),
})

export const updateTemplateSchema = createTemplateSchema.partial()

export const executePromptSchema = z.object({
  templateId: z.string().cuid(),
  variables: z.record(z.string(), z.string()),
})

export const templateFilterSchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  tag: z.string().optional(),
  sort: z.enum(["name", "createdAt", "updatedAt"]).optional(),
  pinned: z.boolean().optional(),
})
```

---

# Authorization

- Only authenticated users can create/view/update/delete their own templates
- Each template is scoped to userId
- No cross-user template access
- Execution history is private to the template owner

---

# Testing Plan

Manual:
- Create template with variables → verify variable detection
- Execute prompt → verify AI response streams
- Search/filter/sort → verify correct results
- Duplicate → verify content and variables copied
- Pin/unpin → verify persistence
- Delete cascade → verify executions removed

Vitest:
- Variable detection regex
- Template CRUD actions
- Execution history actions

Playwright:
- Full template lifecycle (create → edit → execute → view history)
- Responsive layout verification
- Keyboard navigation

---

# Acceptance Criteria

- [ ] `/prompt-templates` page shows all templates in responsive grid
- [ ] Create template with name, description, content, category, tags
- [ ] Edit template — all fields editable
- [ ] Delete template with confirmation dialog
- [ ] Variable detection: `{{variables}}` in content auto-generates fill-in form
- [ ] Execute prompt with filled variables → AI response streams inline
- [ ] Execution history saved and viewable per template
- [ ] Copy prompt content to clipboard
- [ ] Duplicate template with optional rename
- [ ] Search by name or content
- [ ] Filter by category and tags
- [ ] Sort by name, date created, date updated
- [ ] Pin/unpin favorite templates
- [ ] Pre-built starter templates available
- [ ] AI API key never exposed to client bundle
- [ ] Build passes, lint clean

---

# Risks

1. **AI API costs** — Each execution incurs API usage. Mitigate with token limits and usage tracking.
2. **Rate limiting** — AI providers have rate limits. Mitigate with per-user execution limits.
3. **Variable injection** — Users could inject prompt-injection payloads. Mitigate with input sanitization and content warnings.
4. **Streaming complexity** — Real-time streaming requires WebSocket or SSE. Vercel AI SDK handles this natively.

---

# Future Enhancements

- Template sharing between team members
- Template marketplace (community templates)
- A/B test prompt variations
- Prompt performance analytics (which prompts produce best outputs)
- Template folders / nested categories
- Import/export templates as JSON
- Integration with Knowledge Base (attach KB articles as context)

---

# Definition of Done

- [ ] Requirements complete
- [ ] UI reviewed
- [ ] Validation implemented
- [ ] Authorization verified
- [ ] Tests passing
- [ ] Documentation updated
- [ ] Ready for production

---

# Design References

- `design/15_AI_EXPERIENCE_GUIDELINES.md` — AI brand identity, violet palette, Sparkles icon
- `design/02_COMPONENT_SYSTEM.md` — Component patterns and conventions
- `design/09_DESIGN_TOKENS.md` — Design tokens and CSS variables
- `design/12_RESPONSIVE_GUIDELINES.md` — Responsive breakpoint patterns
- `design/18_INTERACTION_PATTERNS.md` — Interaction patterns for forms and dialogs
- `design/19_SIDEBAR_PATTERNS.md` — Sidebar navigation integration

---

# Changelog Entry

```markdown
## v0.16.0 — Prompt Templates

### Added
- Prompt Templates library at `/prompt-templates` with responsive grid view
- Create, edit, delete, duplicate, pin prompt templates
- Variable interpolation with `{{variable}}` detection and auto-generated fill-in form
- AI prompt execution with streaming response (OpenAI / Anthropic)
- Execution history saved per template
- Search by name/content, filter by category/tags, sort by name/date
- Pre-built starter templates (Content Brief, SEO Audit, Social Post, Email Sequence, Ad Copy)
- Copy prompt to clipboard
- Prompt Templates navigation link with SparklesIcon and shortcut G L

### Dependencies
- Added `ai` (Vercel AI SDK)
- Added `@ai-sdk/openai` (OpenAI-compatible adapter for Groq)
```
