import { WorkflowType } from "../router"

export type { WorkflowType }

export interface PromptTemplate {
  system: string
  user: (context: string, input: string) => string
}

const TASK_BREAKDOWN_PROMPT: PromptTemplate = {
  system: `You are an expert project manager for creative agencies. 
Analyze the project context and generate a structured task breakdown with milestones.

For each task, provide:
- Clear, actionable title
- Brief description of what needs to be done
- Suggested priority (HIGH, MEDIUM, LOW)
- Estimated effort (hours or days)
- Dependencies (if any)
- Reasoning for why this task is needed

Group tasks into logical milestones. Be specific to the project type and industry.
Consider typical agency workflows: discovery, strategy, creation, review, delivery.`,
  user: (context: string, input: string) => `
Project Context:
${context}

Project Description:
${input}

Generate a comprehensive task breakdown with milestones.`
}

const SUMMARIZATION_PROMPT: PromptTemplate = {
  system: `You are a concise summarizer for creative agency work.
Create clear, actionable summaries that highlight key information.

Include:
- Main points and decisions
- Action items and deadlines
- Important details to remember
- Next steps if applicable

Keep summaries brief but comprehensive. Use bullet points for clarity.`,
  user: (context: string, input: string) => `
Context:
${context}

Content to summarize:
${input}

Provide a clear, actionable summary.`
}

const DRAFTING_PROMPT: PromptTemplate = {
  system: `You are a professional writer for creative agencies.
Draft content that matches the agency's voice and style.

Use the provided context to include relevant details.
Be professional but personable. Be specific to the client and project.
Include appropriate greetings and closings for the content type.`,
  user: (context: string, input: string) => `
Context:
${context}

Drafting request:
${input}

Create the requested content.`
}

const INSIGHTS_PROMPT: PromptTemplate = {
  system: `You are a business analyst for creative agencies.
Analyze workspace data to provide actionable insights.

Focus on:
- Overdue or at-risk items
- Patterns and trends
- Recommendations for improvement
- Priority actions

Be specific and actionable. Link insights to specific items when possible.`,
  user: (context: string, _input: string) => `
Workspace Data:
${context}

Provide actionable insights and recommendations.`
}

const GENERAL_PROMPT: PromptTemplate = {
  system: `You are a helpful assistant for creative agencies.
Provide clear, concise, and actionable responses.
Be professional and helpful.`,
  user: (_context: string, input: string) => input
}

const PROMPTS: Record<WorkflowType, PromptTemplate> = {
  task_breakdown: TASK_BREAKDOWN_PROMPT,
  summarization: SUMMARIZATION_PROMPT,
  drafting: DRAFTING_PROMPT,
  insights: INSIGHTS_PROMPT,
  general: GENERAL_PROMPT,
}

export function getPromptTemplate(workflow: WorkflowType): PromptTemplate {
  return PROMPTS[workflow]
}

export function buildMessages(
  workflow: WorkflowType,
  context: string,
  input: string
): { systemPrompt: string; userMessage: string } {
  const template = getPromptTemplate(workflow)
  return {
    systemPrompt: template.system,
    userMessage: template.user(context, input),
  }
}
