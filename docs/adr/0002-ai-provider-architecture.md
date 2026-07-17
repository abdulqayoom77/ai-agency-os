# ADR-0002: AI Provider Architecture

Status: Accepted
Date: 2026-07-17
Feature: AI Foundation (context/features/ai/)

---

## Context

ContextOS requires AI capabilities for task breakdown, summarization, drafting, and workspace insights. The platform must:

1. Support multiple AI providers (Groq, OpenAI, Claude, Gemini)
2. Allow switching providers without changing business logic
3. Optimize for cost (free models for MVP, premium models later)
4. Handle streaming responses for real-time AI output
5. Keep API keys secure (server-side only)

---

## Decision

### 1. Provider Abstraction Layer

Implement a provider-agnostic AI layer that abstracts the underlying model:

```
src/lib/ai/
├── provider.ts          # Provider interface
├── groq.ts              # Groq implementation
├── openai.ts            # OpenAI implementation (future)
├── claude.ts            # Claude implementation (future)
├── router.ts            # Intelligent routing logic
├── context-engine.ts    # Assembles workspace context
└── prompts/             # Prompt templates for each workflow
```

**Provider Interface:**

```typescript
interface AIProvider {
  chat(messages: Message[], options?: ChatOptions): Promise<ChatResponse>
  stream(messages: Message[], options?: ChatOptions): AsyncIterable<ChatChunk>
}
```

### 2. Intelligent Model Routing

Route tasks to the optimal model based on complexity:

| Task Type | Model | Rationale |
|-----------|-------|-----------|
| Classification, formatting, short summaries | Groq/Llama, GPT-4o-mini | Fast, cheap, good enough |
| Task breakdown, drafting, complex reasoning | GPT-4o, Claude Sonnet | Higher quality, worth the cost |
| Strategic planning, long-form content | GPT-4o, Claude Opus | Premium quality for premium tasks |

**MVP:** All tasks use Groq (free, fast, validates workflows).
**Future:** Router selects model based on task type and user tier.

### 3. Streaming Architecture

Use Server-Sent Events (SSE) for streaming AI responses:

- **Long-form generation** (drafting, breakdown, summarization): Stream via API routes
- **Short mutations** (save AI output, approve/reject): Use Server Actions

```typescript
// API route for streaming
app/api/ai/stream/route.ts

// Server action for mutations
app/actions/ai/approve.ts
```

### 4. Context Engine

Assemble relevant workspace data into AI prompts:

**Input:** Current entity (project, note, task) + related entities
**Output:** Structured context string for AI prompt

**Context Assembly Rules:**
- Always include: Current entity details
- Include related: Client info, project tasks, linked notes
- Optional: Knowledge base articles, file summaries
- Limit: Stay within token limits (truncate oldest/least relevant)

### 5. Security

- All AI API calls happen server-side (Route Handlers)
- API keys stored in environment variables, never exposed to client
- Rate limiting applied per user/organization
- AI outputs logged for debugging (not stored permanently in V1)

---

## Consequences

### Positive

- Provider-agnostic: Switch between models without code changes
- Cost optimization: Route cheap tasks to cheap models
- Streaming: Real-time AI output improves UX
- Secure: API keys never leave server
- Testable: Mock provider for testing AI workflows

### Negative

- Additional abstraction layer adds complexity
- Streaming requires careful error handling
- Context engine needs tuning to stay within token limits
- Provider-specific quirks must be handled in abstraction layer

### Neutral

- MVP uses single provider (Groq), so abstraction is forward-looking
- Future providers (OpenAI, Claude) will need implementation effort
- Intelligent routing adds decision logic that must be maintained

---

## References

- AI workflow standards: `context/standards/ai-workflow.md`
- Tech stack: `docs/tech-stack.md`
- Product requirements: `docs/product-requirements.md`
