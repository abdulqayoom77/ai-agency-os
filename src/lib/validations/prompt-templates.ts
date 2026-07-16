import { z } from "zod/v4"

export const createTemplateSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  description: z.string().max(1000).optional(),
  content: z.string().min(10, "Content must be at least 10 characters").max(50000),
  category: z.string().min(1, "Category is required").max(100),
  tags: z.array(z.string().max(50)).max(20).default([]),
})

export const updateTemplateSchema = createTemplateSchema.partial()

export const executePromptSchema = z.object({
  templateId: z.string().min(1, "Template ID is required"),
  variables: z.record(z.string(), z.string()).default({}),
})

export const templateFilterSchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  tag: z.string().optional(),
  sort: z.enum(["name", "createdAt", "updatedAt"]).optional(),
  pinned: z.boolean().optional(),
})

export type CreateTemplateInput = z.infer<typeof createTemplateSchema>
export type UpdateTemplateInput = z.infer<typeof updateTemplateSchema>
export type ExecutePromptInput = z.infer<typeof executePromptSchema>
export type TemplateFilterInput = z.infer<typeof templateFilterSchema>
