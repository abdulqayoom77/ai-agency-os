# ContextOS — Glossary

## Product

| Term | Definition |
|------|------------|
| **ContextOS** | An AI-native operating system for digital agencies. One workspace where AI understands projects, clients, tasks, notes, files, and knowledge — and actively assists with execution. |
| **Agency** | A business that provides services (marketing, design, development, content, creative) to clients. Primary target user. |
| **Workspace** | An Organization's complete data environment — clients, projects, tasks, notes, files, knowledge base, prompt templates. |
| **AI-native** | AI is embedded into every workflow, not a separate chatbot. The intelligence layer powers every module. |

## Core Entities

| Term | Definition |
|------|------------|
| **Organization** | The top-level entity. Every workspace belongs to an Organization. Users belong to Organizations through Memberships. |
| **Membership** | The relationship between a User and an Organization. Includes role (Owner, Admin, Member, Viewer). |
| **Client** | A customer of the agency. Has contact info, status, and is linked to Projects. |
| **Project** | A unit of work for a Client. Has status, tasks, notes, files, and knowledge base entries. |
| **Task** | A discrete unit of work within a Project. Has status (TODO, IN_PROGRESS, REVIEW, DONE), priority, and due date. |
| **Note** | A document or meeting note within a Project. Used for AI summarization and project context. |
| **Knowledge Base** | Reusable information (snippets, references, guides) that can be linked to Projects and used by AI for context. |
| **File** | Uploaded document, image, or asset stored in Cloudinary. |
| **Prompt Template** | A reusable AI prompt with variables. Used for drafting, summarization, and other AI workflows. |

## AI Concepts

| Term | Definition |
|------|------------|
| **Context Engine** | The system that assembles relevant workspace data (client, project, tasks, notes, files) into AI prompts. |
| **Provider Abstraction** | A layer that allows switching between AI models (Groq, OpenAI, Claude) without changing business logic. |
| **Intelligent Routing** | Automatically selecting the best AI model for each task based on complexity and cost. |
| **Progressive Autonomy** | AI earns trust by starting with user confirmation for all actions, then gradually gaining independence. |
| **AI Acceptance Rate** | Percentage of AI-generated outputs that users approve with little or no editing. Primary quality metric. |
| **AI Action** | Any AI-assisted workflow: task breakdown, summarization, drafting, insights. |

## AI Workflows (V1)

| Term | Definition |
|------|------------|
| **Project → Task Breakdown** | AI generates milestones and tasks from a project description. User reviews, edits, and saves. |
| **Summarization** | AI generates a summary of notes, project status, or other content. User can copy or save. |
| **Drafting** | AI generates emails, proposals, or client updates using templates and workspace context. User edits before sending. |
| **Workspace Insights** | AI surfaces actionable items: overdue tasks, stalled projects, inactive clients, upcoming deadlines. |

## Business Model

| Term | Definition |
|------|------------|
| **Free Tier** | 1 user, limited projects, limited AI usage. |
| **Pro Tier** | Unlimited projects, full AI features, higher AI limits. $15-20/month. |
| **Team/Enterprise** | Multi-user workspaces, roles, client portal, advanced features. V2+. |

## Metrics

| Term | Definition |
|------|------------|
| **Activation Rate** | Percentage of signups who complete onboarding + create first project + complete one AI action. Target: 50%+. |
| **AI Acceptance Rate** | Percentage of AI outputs approved with little editing. Target: 75%+. |
| **Time to First Value** | How fast users get their first "AI moment" after signup. Target: <5 minutes. |
| **D7 Retention** | Percentage of users who return after 7 days. Target: 35%+. |
| **D30 Retention** | Percentage of users who return after 30 days. Target: 20%+. |
