# ADR-0004: AI Context Strategy

Status: Accepted
Date: 2026-07-17
Feature: AI Foundation (context/features/ai/)

---

## Context

ContextOS's core value proposition is that AI understands the entire workspace — clients, projects, tasks, notes, files, and knowledge base. The context strategy determines:

1. How AI gets access to workspace data
2. How to stay within LLM token limits
3. How to keep responses fast and relevant
4. How to scale from MVP to production

---

## Decision

### 1. MVP: Full Context Injection

Send all relevant workspace data directly in the AI prompt.

**Context Assembly:**

```typescript
interface ContextPayload {
  organization: { name, plan }
  client?: { name, email, company, notes }
  project: { name, description, status, tasks, notes }
  knowledgeBase?: KnowledgeBaseEntry[]
  fileSummaries?: string[]
}

// Assemble context for AI prompt
const context = await assembleContext({
  organizationId,
  projectId,
  includeClient: true,
  includeTasks: true,
  includeNotes: true,
  includeKnowledgeBase: true,
  maxTokens: 4000  // Leave room for response
})
```

**Token Budget (V1):**

| Component | Max Tokens |
|-----------|------------|
| System prompt | 500 |
| Organization context | 200 |
| Client context | 300 |
| Project context | 500 |
| Tasks | 800 |
| Notes | 800 |
| Knowledge base | 500 |
| User input | 200 |
| **Total input** | **3,800** |
| **Response budget** | **1,200** |
| **Model limit** | **5,000** |

### 2. Context Truncation Rules

When context exceeds token limits:

1. **Prioritize recency** — Latest notes/tasks first
2. **Prioritize relevance** — Current project > other projects
3. **Summarize long content** — Truncate notes to first 200 words
4. **Exclude low-value data** — Skip empty fields, old file metadata

### 3. Future: RAG with Vector Database

When workspaces grow beyond full-context limits:

**Trigger:** Organization has >100 tasks, >50 notes, >20 knowledge base entries

**Architecture:**

```
User input → Embed query → Vector search → Retrieve top-K chunks → Assemble context → AI
```

**Vector DB options:**
- Pinecone (managed, easy)
- pgvector (PostgreSQL extension, no new infra)
- Weaviate (open-source, flexible)

**Recommendation:** pgvector — keeps everything in PostgreSQL, no new infrastructure.

### 4. Caching Strategy

Cache AI outputs to reduce redundant API calls:

| Cache Type | TTL | Invalidation |
|------------|-----|--------------|
| Project summaries | 1 hour | On project update |
| Task breakdowns | Never (user edits) | On manual regeneration |
| Workspace insights | 15 minutes | On data change |
| Drafts | Never | User edits |

**Cache key:** `ai:{organizationId}:{workflowType}:{entityId}:{hash}`

### 5. Context Quality

AI output quality depends on context quality:

- **Bad context → Bad AI:** If context is irrelevant or incomplete, AI output will be poor
- **Good context → Good AI:** If context is comprehensive and relevant, AI output will be useful

**Context quality rules:**
1. Always include the current entity (what user is looking at)
2. Include related entities (client for project, project for task)
3. Include recent activity (last 5 notes, last 10 tasks)
4. Exclude无关 data (other clients' projects, archived items)

---

## Consequences

### Positive

- Full context injection is simple to implement
- No vector database infrastructure needed for MVP
- Context is deterministic (same input → same context)
- Easy to debug (context is visible in prompts)

### Negative

- Token costs scale with workspace size
- Large workspaces may exceed context limits
- No semantic search (exact matches only)

### Neutral

- RAG migration is straightforward when needed
- pgvector keeps infrastructure simple
- Caching reduces costs but adds invalidation complexity

---

## References

- AI provider architecture: `docs/adr/0002-ai-provider-architecture.md`
- AI workflow standards: `context/standards/ai-workflow.md`
- Tech stack: `docs/tech-stack.md`
