import { WorkflowType } from "./router"

export interface WorkspaceContext {
  client?: {
    id: string
    name: string
    email?: string
    company?: string
    status: string
  }
  project?: {
    id: string
    name: string
    description?: string
    status: string
  }
  tasks?: Array<{
    id: string
    title: string
    description?: string
    status: string
    priority: string
    dueDate?: string
  }>
  notes?: Array<{
    id: string
    title: string
    content: string
    createdAt: string
  }>
  knowledgeBase?: Array<{
    id: string
    title: string
    content: string
  }>
  files?: Array<{
    id: string
    name: string
    type: string
  }>
  promptTemplate?: {
    id: string
    name: string
    content: string
  }
  allClients?: Array<{
    id: string
    name: string
    status: string
  }>
  allProjects?: Array<{
    id: string
    name: string
    status: string
  }>
  allTasks?: Array<{
    id: string
    title: string
    status: string
    priority: string
    dueDate?: string
  }>
}

const TOKEN_BUDGET = 4000
const CHARS_PER_TOKEN = 4
const MAX_CHARS = TOKEN_BUDGET * CHARS_PER_TOKEN

function truncateText(text: string, maxWords: number): string {
  const words = text.split(/\s+/)
  if (words.length <= maxWords) return text
  return words.slice(0, maxWords).join(" ") + "..."
}

function estimateTokens(text: string): number {
  return Math.ceil(text.length / CHARS_PER_TOKEN)
}

export function assembleContext(
  workflow: WorkflowType,
  context: WorkspaceContext
): string {
  const sections: string[] = []

  switch (workflow) {
    case "task_breakdown":
      return assembleTaskBreakdownContext(context)
    case "summarization":
      return assembleSummarizationContext(context)
    case "drafting":
      return assembleDraftingContext(context)
    case "insights":
      return assembleInsightsContext(context)
    case "general":
      return assembleGeneralContext(context)
    default:
      return ""
  }
}

function assembleTaskBreakdownContext(context: WorkspaceContext): string {
  const sections: string[] = []
  let totalTokens = 0

  if (context.client) {
    const clientSection = `Client: ${context.client.name}${context.client.company ? ` (${context.client.company})` : ""}`
    const tokens = estimateTokens(clientSection)
    if (totalTokens + tokens < MAX_CHARS) {
      sections.push(clientSection)
      totalTokens += tokens
    }
  }

  if (context.project) {
    const projectSection = `Project: ${context.project.name}${context.project.description ? `\nDescription: ${truncateText(context.project.description, 50)}` : ""}`
    const tokens = estimateTokens(projectSection)
    if (totalTokens + tokens < MAX_CHARS) {
      sections.push(projectSection)
      totalTokens += tokens
    }
  }

  if (context.tasks && context.tasks.length > 0) {
    const tasksText = context.tasks
      .slice(0, 10)
      .map((t) => `- ${t.title} (${t.status}, ${t.priority})`)
      .join("\n")
    const tasksSection = `Existing Tasks:\n${tasksText}`
    const tokens = estimateTokens(tasksSection)
    if (totalTokens + tokens < MAX_CHARS) {
      sections.push(tasksSection)
      totalTokens += tokens
    }
  }

  if (context.knowledgeBase && context.knowledgeBase.length > 0) {
    const kbText = context.knowledgeBase
      .slice(0, 3)
      .map((kb) => `- ${kb.title}: ${truncateText(kb.content, 50)}`)
      .join("\n")
    const kbSection = `Knowledge Base:\n${kbText}`
    const tokens = estimateTokens(kbSection)
    if (totalTokens + tokens < MAX_CHARS) {
      sections.push(kbSection)
      totalTokens += tokens
    }
  }

  return sections.join("\n\n")
}

function assembleSummarizationContext(context: WorkspaceContext): string {
  const sections: string[] = []
  let totalTokens = 0

  if (context.project) {
    const projectSection = `Project: ${context.project.name} (${context.project.status})`
    sections.push(projectSection)
    totalTokens += estimateTokens(projectSection)
  }

  if (context.notes && context.notes.length > 0) {
    const notesText = context.notes
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)
      .map((n) => `## ${n.title}\n${truncateText(n.content, 100)}`)
      .join("\n\n")
    const notesSection = `Notes:\n${notesText}`
    const tokens = estimateTokens(notesSection)
    if (totalTokens + tokens < MAX_CHARS) {
      sections.push(notesSection)
      totalTokens += tokens
    }
  }

  if (context.tasks && context.tasks.length > 0) {
    const tasksText = context.tasks
      .map((t) => `- ${t.title}: ${t.status}`)
      .join("\n")
    const tasksSection = `Tasks Status:\n${tasksText}`
    const tokens = estimateTokens(tasksSection)
    if (totalTokens + tokens < MAX_CHARS) {
      sections.push(tasksSection)
      totalTokens += tokens
    }
  }

  return sections.join("\n\n")
}

function assembleDraftingContext(context: WorkspaceContext): string {
  const sections: string[] = []
  let totalTokens = 0

  if (context.client) {
    const clientSection = `Client: ${context.client.name}${context.client.company ? ` (${context.client.company})` : ""}${context.client.email ? `\nEmail: ${context.client.email}` : ""}`
    sections.push(clientSection)
    totalTokens += estimateTokens(clientSection)
  }

  if (context.project) {
    const projectSection = `Project: ${context.project.name}${context.project.description ? `\nDescription: ${truncateText(context.project.description, 100)}` : ""}`
    const tokens = estimateTokens(projectSection)
    if (totalTokens + tokens < MAX_CHARS) {
      sections.push(projectSection)
      totalTokens += tokens
    }
  }

  if (context.promptTemplate) {
    const templateSection = `Template: ${context.promptTemplate.name}\n${context.promptTemplate.content}`
    const tokens = estimateTokens(templateSection)
    if (totalTokens + tokens < MAX_CHARS) {
      sections.push(templateSection)
      totalTokens += tokens
    }
  }

  if (context.knowledgeBase && context.knowledgeBase.length > 0) {
    const kbText = context.knowledgeBase
      .slice(0, 3)
      .map((kb) => `- ${kb.title}: ${truncateText(kb.content, 50)}`)
      .join("\n")
    const kbSection = `Knowledge Base:\n${kbText}`
    const tokens = estimateTokens(kbSection)
    if (totalTokens + tokens < MAX_CHARS) {
      sections.push(kbSection)
      totalTokens += tokens
    }
  }

  return sections.join("\n\n")
}

function assembleInsightsContext(context: WorkspaceContext): string {
  const sections: string[] = []
  let totalTokens = 0

  if (context.allTasks && context.allTasks.length > 0) {
    const overdueTasks = context.allTasks.filter(
      (t) => t.dueDate && new Date(t.dueDate) < new Date()
    )
    const tasksText = context.allTasks
      .slice(0, 20)
      .map((t) => `- ${t.title} (${t.status}, ${t.priority})${t.dueDate ? ` - Due: ${t.dueDate}` : ""}`)
      .join("\n")
    const tasksSection = `All Tasks (${context.allTasks.length} total):\n${tasksText}${overdueTasks.length > 0 ? `\n\nOverdue Tasks: ${overdueTasks.length}` : ""}`
    const tokens = estimateTokens(tasksSection)
    if (totalTokens + tokens < MAX_CHARS) {
      sections.push(tasksSection)
      totalTokens += tokens
    }
  }

  if (context.allProjects && context.allProjects.length > 0) {
    const projectsText = context.allProjects
      .map((p) => `- ${p.name} (${p.status})`)
      .join("\n")
    const projectsSection = `All Projects (${context.allProjects.length} total):\n${projectsText}`
    const tokens = estimateTokens(projectsSection)
    if (totalTokens + tokens < MAX_CHARS) {
      sections.push(projectsSection)
      totalTokens += tokens
    }
  }

  if (context.allClients && context.allClients.length > 0) {
    const clientsText = context.allClients
      .map((c) => `- ${c.name} (${c.status})`)
      .join("\n")
    const clientsSection = `All Clients (${context.allClients.length} total):\n${clientsText}`
    const tokens = estimateTokens(clientsSection)
    if (totalTokens + tokens < MAX_CHARS) {
      sections.push(clientsSection)
      totalTokens += tokens
    }
  }

  return sections.join("\n\n")
}

function assembleGeneralContext(context: WorkspaceContext): string {
  const sections: string[] = []

  if (context.client) {
    sections.push(`Client: ${context.client.name}`)
  }

  if (context.project) {
    sections.push(`Project: ${context.project.name}`)
  }

  return sections.join("\n\n")
}
