# ADR-0005: AI Trust and Progressive Autonomy

Status: Accepted
Date: 2026-07-17
Feature: AI Workflows (context/features/ai/)

---

## Context

ContextOS embeds AI into every workflow. Users need to trust AI before they let it act on their data. The trust model must:

1. Prevent AI from making irreversible changes without approval
2. Build user confidence over time
3. Track AI quality for continuous improvement
4. Scale to more autonomous AI in future versions

---

## Decision

### 1. Progressive Autonomy Model

AI earns trust through demonstrated quality:

| Phase | Autonomy Level | User Interaction |
|-------|---------------|------------------|
| **V1 (MVP)** | AI proposes, user confirms | Every action requires approval |
| **V2** | AI suggests, user reviews | Low-risk actions auto-approved |
| **V3** | AI acts, user overrides | AI operates autonomously on routine tasks |

**V1 Rule:** Every AI-generated action that modifies data requires user confirmation. No exceptions.

### 2. AI Output Pattern

Every AI workflow follows this pattern:

```
1. User triggers AI action
2. Context engine assembles workspace data
3. AI generates output
4. AI explains reasoning
5. User reviews output
6. User edits (optional)
7. User approves/rejects
8. If approved → save to database
9. If rejected → discard, no changes
```

**Example:**

```typescript
// AI task breakdown
const result = await aiTaskBreakdown({
  projectId: 'abc123',
  description: 'Build a landing page for Client X'
})

// Result includes:
// - tasks: GeneratedTask[]  (the output)
// - reasoning: string       ("I created these tasks because...")
// - confidence: number      (0-1, how confident AI is)
```

### 3. Reasoning Transparency

AI must explain its reasoning for every suggestion:

**Template:**

> "Based on your project description mentioning [X], I created [Y tasks/summaries/drafts] because [reasoning]. You can edit or regenerate any of these."

**Where reasoning appears:**
- Task breakdown: Below the generated tasks
- Summarization: Below the summary
- Drafting: Below the draft
- Insights: In the insight card description

### 4. Feedback Collection

Track user interactions with AI outputs:

```typescript
interface AIFeedback {
  action: 'accepted' | 'rejected' | 'edited' | 'regenerated'
  workflowType: 'breakdown' | 'summarization' | 'drafting' | 'insights'
  entityId: string
  editDistance?: number  // How much user changed the output
  timestamp: Date
}
```

**V1 Usage:** Analytics only. No automatic model retraining.

**V2 Usage:** Aggregate feedback to:
- Identify low-quality workflows
- Improve prompt templates
- Adjust model routing
- Build organization-level preferences

### 5. Edit Experience

AI output must be easy to modify:

- **Inline editing** — Edit AI output directly in the UI
- **Regenerate** — Ask AI to try again with the same context
- **Partial accept** — Accept some tasks, reject others
- **Bulk edit** — Edit multiple items at once

**Design principle:** Editing AI output should feel like editing a document, not fighting a system.

---

## Consequences

### Positive

- Users always maintain control over their data
- Reasoning transparency builds trust
- Feedback data enables continuous improvement
- Progressive autonomy allows gradual trust building

### Negative

- User must confirm every action (slower than fully autonomous)
- No automatic learning from corrections in V1
- Reasoning explanations add UI complexity

### Neutral

- V1 is intentionally conservative (safe but slow)
- V2/V3 autonomy levels depend on V1 feedback quality
- Feedback analytics require storage and processing

---

## References

- AI provider architecture: `docs/adr/0002-ai-provider-architecture.md`
- AI context strategy: `docs/adr/0004-ai-context-strategy.md`
- Product requirements: `docs/product-requirements.md`
