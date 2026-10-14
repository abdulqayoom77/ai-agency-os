"use server"

import { auth } from "@/lib/auth/auth"
import { getOrganizationIdForUser } from "@/lib/auth/helpers"
import { prisma } from "@/lib/db/prisma"
import {
  createTemplateSchema,
  updateTemplateSchema,
  executePromptSchema,
  templateFilterSchema,
  type CreateTemplateInput,
  type UpdateTemplateInput,
  type ExecutePromptInput,
  type TemplateFilterInput,
} from "@/lib/validations/prompt-templates"
import { executePromptSync } from "@/lib/ai/groq"
import { DEFAULT_MODEL } from "@/config/prompt-templates"
import { checkRateLimit } from "@/lib/rate-limit"
import { assertNotDemo } from "@/lib/demo/guard"

const TEMPLATE_RATE_LIMITS = {
  read: { limit: 60, windowMs: 60 * 1000 },
  create: { limit: 30, windowMs: 60 * 1000 },
  update: { limit: 60, windowMs: 60 * 1000 },
  delete: { limit: 10, windowMs: 60 * 1000 },
} as const

async function checkTemplateRateLimit(
  userId: string,
  action: keyof typeof TEMPLATE_RATE_LIMITS,
): Promise<void> {
  const key = `template:${action}:${userId}`
  const result = await checkRateLimit(key, TEMPLATE_RATE_LIMITS[action])
  if (!result.allowed) {
    const retryMinutes = Math.ceil(result.retryAfter / 60)
    throw new Error(
      `Too many ${action} operations. Please try again in ${retryMinutes} minute${retryMinutes > 1 ? "s" : ""}.`,
    )
  }
}

function detectVariables(content: string): string[] {
  const regex = /\{\{(\w+)\}\}/g
  const vars = new Set<string>()
  let match
  while ((match = regex.exec(content)) !== null) {
    if (match[1]) vars.add(match[1])
  }
  return Array.from(vars)
}

function interpolateVariables(
  content: string,
  variables: Record<string, string>
): string {
  return content.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
    return variables[key] ?? `{{${key}}}`
  })
}

export type PromptTemplateData = {
  id: string
  name: string
  description: string | null
  content: string
  category: string
  tags: string[]
  isPinned: boolean
  variables: string[]
  executionCount: number
  lastExecutedAt: Date | null
  createdAt: Date
  updatedAt: Date
}

export async function getTemplates(
  filters?: TemplateFilterInput
): Promise<PromptTemplateData[]> {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")
  const organizationId = await getOrganizationIdForUser(session.user.id)
  await checkTemplateRateLimit(session.user.id, "read")

  const parsed = templateFilterSchema.safeParse(filters ?? {})
  const f = parsed.success ? parsed.data : {}

  const where = {
    organizationId,
    ...(f.search && {
      OR: [
        { name: { contains: f.search, mode: "insensitive" as const } },
        { description: { contains: f.search, mode: "insensitive" as const } },
        { content: { contains: f.search, mode: "insensitive" as const } },
      ],
    }),
    ...(f.category && { category: f.category }),
    ...(f.tag && { tags: { has: f.tag } }),
    ...(f.pinned !== undefined && { isPinned: f.pinned }),
  }

  const templates = await prisma.promptTemplate.findMany({
    where,
    orderBy: [
      { isPinned: "desc" },
      { [f.sort ?? "updatedAt"]: "desc" },
    ],
    include: {
      executions: {
        select: { createdAt: true },
        orderBy: { createdAt: "desc" },
        take: 1,
      },
      _count: { select: { executions: true } },
    },
  })

  return templates.map((t) => ({
    id: t.id,
    name: t.name,
    description: t.description,
    content: t.content,
    category: t.category,
    tags: t.tags,
    isPinned: t.isPinned,
    variables: detectVariables(t.content),
    executionCount: t._count.executions,
    lastExecutedAt: t.executions[0]?.createdAt ?? null,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt,
  }))
}

export async function getTemplate(id: string) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")
  const organizationId = await getOrganizationIdForUser(session.user.id)
  await checkTemplateRateLimit(session.user.id, "read")

  const template = await prisma.promptTemplate.findFirst({
    where: { id, organizationId },
    include: {
      executions: {
        orderBy: { createdAt: "desc" },
        take: 20,
      },
    },
  })

  if (!template) throw new Error("Template not found")

  return {
    ...template,
    variables: detectVariables(template.content),
  }
}

export async function createTemplate(input: CreateTemplateInput) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")
  const organizationId = await getOrganizationIdForUser(session.user.id)
  await checkTemplateRateLimit(session.user.id, "create")

  const parsed = createTemplateSchema.safeParse(input)
  if (!parsed.success) throw new Error("Invalid input")

  const template = await prisma.promptTemplate.create({
    data: {
      ...parsed.data,
      userId: session.user.id,
      organizationId,
    },
  })

  return template
}

export async function updateTemplate(id: string, input: UpdateTemplateInput) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")
  const organizationId = await getOrganizationIdForUser(session.user.id)
  await checkTemplateRateLimit(session.user.id, "update")

  const existing = await prisma.promptTemplate.findFirst({
    where: { id, organizationId },
  })
  if (!existing) throw new Error("Template not found")

  const parsed = updateTemplateSchema.safeParse(input)
  if (!parsed.success) throw new Error("Invalid input")

  const template = await prisma.promptTemplate.update({
    where: { id },
    data: parsed.data,
  })

  return template
}

export async function deleteTemplate(id: string) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")
  const organizationId = await getOrganizationIdForUser(session.user.id)
  await checkTemplateRateLimit(session.user.id, "delete")

  const existing = await prisma.promptTemplate.findFirst({
    where: { id, organizationId },
  })
  if (!existing) throw new Error("Template not found")

  await prisma.promptTemplate.delete({ where: { id } })
}

export async function duplicateTemplate(id: string, newName?: string) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")
  const organizationId = await getOrganizationIdForUser(session.user.id)
  await checkTemplateRateLimit(session.user.id, "create")

  const existing = await prisma.promptTemplate.findFirst({
    where: { id, organizationId },
  })
  if (!existing) throw new Error("Template not found")

  const template = await prisma.promptTemplate.create({
    data: {
      name: newName ?? `${existing.name} (Copy)`,
      description: existing.description,
      content: existing.content,
      category: existing.category,
      tags: existing.tags,
      userId: session.user.id,
      organizationId,
    },
  })

  return template
}

export async function togglePin(id: string) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")
  const organizationId = await getOrganizationIdForUser(session.user.id)
  await checkTemplateRateLimit(session.user.id, "update")

  const existing = await prisma.promptTemplate.findFirst({
    where: { id, organizationId },
  })
  if (!existing) throw new Error("Template not found")

  const template = await prisma.promptTemplate.update({
    where: { id },
    data: { isPinned: !existing.isPinned },
  })

  return template
}

export async function executePrompt(input: ExecutePromptInput) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")
  await assertNotDemo()
  const organizationId = await getOrganizationIdForUser(session.user.id)
  await checkTemplateRateLimit(session.user.id, "create")

  const parsed = executePromptSchema.safeParse(input)
  if (!parsed.success) throw new Error("Invalid input")

  const template = await prisma.promptTemplate.findFirst({
    where: { id: parsed.data.templateId, organizationId },
  })
  if (!template) throw new Error("Template not found")

  const requiredVars = detectVariables(template.content)
  const missingVars = requiredVars.filter(
    (v) => !parsed.data.variables[v]
  )
  if (missingVars.length > 0) {
    throw new Error(`Missing variables: ${missingVars.join(", ")}`)
  }

  const finalPrompt = interpolateVariables(
    template.content,
    parsed.data.variables
  )

  const result = await executePromptSync(finalPrompt)

  const execution = await prisma.promptExecution.create({
    data: {
      templateId: template.id,
      variables: parsed.data.variables,
      prompt: finalPrompt,
      output: result.text,
      model: DEFAULT_MODEL,
      tokensUsed: result.tokensUsed,
      userId: session.user.id,
      organizationId,
    },
  })

  return {
    execution,
    output: result.text,
    tokensUsed: result.tokensUsed,
  }
}

export async function getExecutions(templateId: string) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")
  const organizationId = await getOrganizationIdForUser(session.user.id)
  await checkTemplateRateLimit(session.user.id, "read")

  const template = await prisma.promptTemplate.findFirst({
    where: { id: templateId, organizationId },
  })
  if (!template) throw new Error("Template not found")

  const executions = await prisma.promptExecution.findMany({
    where: { templateId },
    orderBy: { createdAt: "desc" },
    take: 50,
  })

  return executions
}

export async function deleteExecution(id: string) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")
  const organizationId = await getOrganizationIdForUser(session.user.id)
  await checkTemplateRateLimit(session.user.id, "delete")

  const execution = await prisma.promptExecution.findFirst({
    where: { id, userId: session.user.id, organizationId },
  })
  if (!execution) throw new Error("Execution not found")

  await prisma.promptExecution.delete({ where: { id } })
}
