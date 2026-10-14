# Feature: AI Foundation + Core AI Workflows

## Status

Phase: Planning
Status: Spec complete — ready for implementation
Spec: docs/specs/ai-foundation-core-workflows.md

## Overview

Build the AI foundation layer that connects all workspace modules through a provider-agnostic context engine, then implement four core AI workflows that demonstrate the value of an AI-native operating system.

## Components

### 1. Provider Abstraction Layer

**Location:** `src/lib/ai/`

- `provider.ts` — Interface for AI providers
- `groq.ts` — Groq implementation (existing, refactor)
- `router.ts` — Intelligent model routing
- `context-engine.ts` — Assembles workspace context
- `prompts/` — Prompt templates for each workflow

### 2. Context Engine

Assembles relevant workspace data into AI prompts:

| Workflow | Context |
|----------|---------|
| Task Breakdown | Project, client, existing tasks, knowledge base |
| Summarization | Notes, project status, tasks |
| Drafting | Client info, project, prompt template, knowledge base |
| Insights | All tasks, clients, projects (aggregated) |

### 3. Streaming Architecture

- API route: `POST /api/ai/stream`
- Server-Sent Events for real-time output
- Client renders output as it arrives
- Server Actions for mutations (save, approve, reject)

### 4. AI Workflows

#### Task Breakdown
- User describes project
- AI generates milestones and tasks
- User reviews, edits, saves
- Location: Project creation/editing modal

#### Summarization
- User clicks "Summarize" on note/project
- AI generates summary
- User copies or saves as note
- Location: Inline action on notes/projects

#### Drafting
- User clicks "AI Draft" on email/proposal
- AI generates draft using template + context
- User edits before sending
- Location: Email/proposal workflows

#### Workspace Insights
- AI surfaces actionable items automatically
- Overdue tasks, stalled projects, inactive clients, deadlines
- Location: Dashboard cards

### 5. Onboarding

- 3-5 question wizard
- AI generates personalized workspace
- Guided tour highlights AI features
- User completes first AI action within 5 minutes

### 6. Search

- Global search across all entities
- PostgreSQL full-text search
- Keyboard shortcut: Cmd+K
- Results grouped by entity type

## Dependencies

- Organization-first schema (ADR-0003)
- Provider abstraction (ADR-0002)
- Context engine (ADR-0004)
- Trust model (ADR-0005)

## Testing

- Unit tests: Context engine, prompt interpolation
- Integration tests: AI workflows (mock provider)
- E2E tests: User flows (trigger → review → save)

## Timeline

- Weeks 1-2: AI Foundation
- Weeks 3-4: AI Workflows
- Weeks 5-6: Onboarding
- Weeks 7-8: Polish
- Weeks 9-10: Beta
