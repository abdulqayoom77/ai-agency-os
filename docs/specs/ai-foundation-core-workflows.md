# Spec: AI Foundation + Core AI Workflows

## Problem Statement

Agencies waste 10+ hours per week on context switching between disconnected tools (Notion, ClickUp, ChatGPT, Slack, Google Drive). Every AI interaction requires manually gathering context, explaining the project again, and verifying the output. The current platform has basic AI (prompt templates) but no integrated AI workflows that understand the connected workspace.

Users need AI that:
- Understands the relationship between clients, projects, tasks, notes, and files
- Helps execute work inside the workflow, not as a separate chatbot
- Generates task breakdowns, summaries, drafts, and insights from workspace context
- Earns trust through transparent reasoning and user confirmation

## Solution

Build an AI foundation layer that connects all workspace modules through a provider-agnostic context engine, then implement four core AI workflows that demonstrate the value of an AI-native operating system.

### Core Components

1. **Provider Abstraction Layer** — Switch between AI models (Groq, OpenAI, Claude) without changing business logic
2. **Context Engine** — Assemble relevant workspace data into AI prompts
3. **Streaming Architecture** — Real-time AI output via Server-Sent Events
4. **AI Workflows** — Task breakdown, summarization, drafting, workspace insights

## User Stories

### Provider Abstraction

1. As an agency owner, I want the platform to use the best AI model for each task, so that I get high-quality results without worrying about which model to choose
2. As a platform admin, I want to switch AI providers without code changes, so that I can optimize for cost and quality as the product grows
3. As a developer, I want a consistent interface for all AI operations, so that I can add new workflows without learning new APIs

### Context Engine

4. As an agency owner, I want AI to understand my project's context (client info, tasks, notes, files), so that AI suggestions are relevant and accurate
5. As an agency owner, I want AI to access my knowledge base when generating content, so that outputs match my agency's style and standards
6. As an agency owner, I want AI to stay within token limits, so that responses are fast and don't fail
7. As an agency owner, I want AI to prioritize recent and relevant content, so that suggestions are based on current project state

### Streaming

8. As an agency owner, I want to see AI output as it's generated, so that I can start reviewing immediately instead of waiting
9. As an agency owner, I want to cancel AI generation if it's going in the wrong direction, so that I don't waste time
10. As an agency owner, I want streaming to work smoothly without UI lag, so that the experience feels responsive

### AI Task Breakdown

11. As an agency owner, I want to describe a project in one sentence and have AI generate milestones and tasks, so that I can start planning immediately
12. As an agency owner, I want to see AI's reasoning for each task, so that I understand why it was suggested
13. As an agency owner, I want to edit, reorder, or delete AI-generated tasks before saving, so that I maintain control
14. As an agency owner, I want to regenerate the task list if it's not right, so that I can get better suggestions
15. As an agency owner, I want to accept all tasks at once or individually, so that I can work efficiently
16. As an agency owner, I want the task breakdown to consider my client's industry and project type, so that suggestions are relevant

### AI Summarization

17. As an agency owner, I want to summarize a note with one click, so that I can quickly capture key points
18. As an agency owner, I want to summarize project status (tasks, notes, progress), so that I can share updates with clients
19. As an agency owner, I want to choose where to save the summary (as a new note, append to existing note, or copy to clipboard), so that I have flexibility
20. As an agency owner, I want summaries to highlight action items and deadlines, so that nothing falls through the cracks

### AI Drafting

21. As an agency owner, I want to draft a client email using project context, so that I can communicate faster
22. As an agency owner, I want to draft a proposal using client info and project scope, so that I can win more business
23. As an agency owner, I want to use my prompt templates as starting points for drafting, so that outputs match my agency's voice
24. As an agency owner, I want to edit drafts inline before sending, so that I maintain control
25. As an agency owner, I want drafts to include relevant project details automatically, so that I don't copy-paste context

### AI Workspace Insights

26. As an agency owner, I want to see overdue tasks highlighted on my dashboard, so that I can address them immediately
27. As an agency owner, I want to see stalled projects (no activity in 7+ days), so that I can follow up
28. As an agency owner, I want to see inactive clients (no contact in 30+ days), so that I can maintain relationships
29. As an agency owner, I want to see upcoming deadlines in the next 7 days, so that I can plan ahead
30. As an agency owner, I want insights to link directly to the relevant items, so that I can take action immediately

### Onboarding

31. As a new user, I want to answer 3-5 questions about my agency, so that the platform understands my needs
32. As a new user, I want AI to generate a personalized workspace based on my answers, so that I can see value immediately
33. As a new user, I want a guided tour that shows me how to use AI features, so that I don't get lost
34. As a new user, I want to complete my first AI action within 5 minutes of signup, so that I experience the product's value

### Search

35. As an agency owner, I want to search across all clients, projects, tasks, notes, and files, so that I can find information quickly
36. As an agency owner, I want search results to show the entity type and context, so that I can identify the right result
37. As an agency owner, I want to use keyboard shortcuts (Cmd+K) to open search, so that I can work efficiently

### Settings

38. As an agency owner, I want to manage my profile (name, email, avatar), so that my identity is correct
39. As an agency owner, I want to manage my workspace settings (organization name, timezone), so that the platform matches my needs
40. As an agency owner, I want to see my AI usage and limits, so that I know my remaining quota

## Implementation Decisions

### 1. Organization-First Schema

Add an `Organization` model and `Membership` model to support future multi-tenancy:

- Every user gets a default organization on signup
- All entities (clients, projects, tasks, notes, files, knowledge base) get `organizationId`
- Queries are scoped by organization
- MVP users never see "Organization" — it's invisible infrastructure

**Migration:** Add new models and foreign keys. Existing `userId` fields remain for backward compatibility during transition.

### 2. Provider Abstraction

Create `src/lib/ai/` with:

- `provider.ts` — Interface for AI providers
- `groq.ts` — Groq implementation (existing, refactored)
- `router.ts` — Intelligent model routing based on task type
- `context-engine.ts` — Assembles workspace context
- `prompts/` — Prompt templates for each workflow

**Interface:**

```typescript
interface AIProvider {
  chat(messages: Message[], options?: ChatOptions): Promise<ChatResponse>
  stream(messages: Message[], options?: ChatOptions): AsyncIterable<ChatChunk>
}
```

### 3. Context Engine

Assemble context based on workflow type:

| Workflow | Context Included |
|----------|-----------------|
| Task Breakdown | Project, client, existing tasks, knowledge base |
| Summarization | Notes, project status, tasks |
| Drafting | Client info, project, prompt template, knowledge base |
| Insights | All tasks, clients, projects (aggregated) |

**Token budget:** 4,000 tokens input max, 1,200 tokens response budget.

**Truncation rules:**
- Prioritize recency (latest notes/tasks first)
- Prioritize relevance (current project > other projects)
- Summarize long content (truncate notes to 200 words)
- Skip empty fields

### 4. Streaming via API Routes

Use dedicated API routes for streaming (not Server Actions):

```
POST /api/ai/stream
```

- Server assembles context
- Calls AI provider with streaming
- Returns SSE stream to client
- Client renders output in real-time

Server Actions remain for mutations (save AI output, approve/reject).

### 5. AI Output Pattern

Every AI workflow follows:

1. User triggers AI action
2. Context engine assembles workspace data
3. AI generates output (streamed)
4. AI explains reasoning (included in output)
5. User reviews output
6. User edits (optional, inline)
7. User approves/rejects
8. If approved → save via Server Action
9. If rejected → discard, no changes

### 6. Feedback Collection

Track user interactions with AI outputs:

```typescript
interface AIFeedback {
  action: 'accepted' | 'rejected' | 'edited' | 'regenerated'
  workflowType: 'breakdown' | 'summarization' | 'drafting' | 'insights'
  entityId: string
  editDistance?: number
  timestamp: Date
}
```

**V1:** Analytics only. No automatic retraining.

### 7. Onboarding Flow

1. Signup (email or OAuth)
2. Onboarding wizard (3-5 questions: agency type, team size, clients, services, biggest challenge)
3. AI generates personalized workspace (sample clients, projects, tasks, knowledge base categories)
4. Guided tour highlights AI features
5. User completes first AI action (task breakdown on sample project)

### 8. Search Implementation

Global search across all entities:

- Use PostgreSQL full-text search (no new infrastructure)
- Search fields: client name/email/company, project name/description, task title/description, note title/content, knowledge base title/content, file name
- Results grouped by entity type
- Keyboard shortcut: Cmd+K / Ctrl+K

## Testing Decisions

### Testing Approach

- **Unit tests:** Context engine assembly, prompt interpolation, provider abstraction
- **Integration tests:** AI workflow end-to-end (mock provider)
- **E2E tests:** User flows (trigger AI → review output → approve/save)

### What to Test

- Context assembly includes correct entities for each workflow type
- Token budget is respected (context doesn't exceed limits)
- Streaming responses are delivered correctly
- AI output can be edited and saved
- Feedback is recorded correctly
- Onboarding wizard generates appropriate workspace
- Search returns relevant results across entity types

### What NOT to Test

- AI model output quality (subjective, tested by users)
- Provider-specific behavior (abstracted away)
- UI rendering details (tested by visual review)

### Prior Art

- Existing tests in `tests/` directory
- Playwright for E2E tests
- Vitest for unit/integration tests

## Out of Scope

- **RAG / Vector database** — Full context injection for MVP, RAG later
- **AI learning from corrections** — V1 tracks feedback only, no retraining
- **Team collaboration** — Single-user MVP, multi-user V2
- **Client portal** — V2
- **Billing & subscriptions** — V2
- **Calendar & scheduling** — V2
- **Notifications** — V2 (in-app first, email later)
- **Audit logs** — V2/V3
- **Advanced analytics** — V2
- **AI Agent/Architect** — V3 (autonomous workflows, SOP generation)

## Further Notes

### Risk: AI Quality

The biggest risk is AI producing mediocre outputs that users ignore after first use. Mitigation:

- Spend extra time on prompt engineering
- Test AI features extensively before beta
- Have 2-3 "wow moment" workflows that are genuinely impressive
- Don't ship AI features until they're consistently good

### Risk: Scope Creep

As a solo founder with 8-10 week target, V1 must stay focused. Mitigation:

- This spec defines V1 scope — nothing else
- Defer anything that doesn't directly improve core AI workflow
- Ship with 1-2 exceptional AI features, not 5 mediocre ones

### Success Criteria

- 50%+ activation rate (signup → first AI action)
- 75%+ AI acceptance rate
- 5-10 AI actions per active user per week
- 35%+ D7 retention

### Timeline

- **Weeks 1-2:** AI Foundation (provider abstraction, context engine, streaming)
- **Weeks 3-4:** AI Workflows (breakdown, summarization, drafting, insights)
- **Weeks 5-6:** Onboarding (wizard, personalized workspace, guided tour)
- **Weeks 7-8:** Polish (search, settings, analytics, feedback, production readiness)
- **Weeks 9-10:** Beta recruitment and iteration
