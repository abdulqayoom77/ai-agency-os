import { z } from "zod"

export const KNOWLEDGE_BASE_CATEGORIES = [
  "Brand Guidelines",
  "API Documentation",
  "Style Guide",
  "Client Reference",
  "Process",
  "General",
] as const

export type KnowledgeBaseCategory = (typeof KNOWLEDGE_BASE_CATEGORIES)[number]

export const KNOWLEDGE_BASE_CATEGORY_COLORS: Record<string, string> = {
  "Brand Guidelines": "blue",
  "API Documentation": "green",
  "Style Guide": "purple",
  "Client Reference": "amber",
  Process: "rose",
  General: "gray",
}

const attachmentSchema = z.object({
  url: z.string().max(1000000),
  name: z.string().max(100),
  size: z.number().max(5242880),
})

export const createKnowledgeBaseSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title must be at most 200 characters"),
  content: z.string().max(100000, "Content must be at most 100,000 characters").optional(),
  category: z.enum(KNOWLEDGE_BASE_CATEGORIES),
  tags: z
    .array(z.string().max(50, "Tag must be at most 50 characters"))
    .max(20, "Maximum 20 tags")
    .optional(),
  attachments: z.array(attachmentSchema).max(10, "Maximum 10 images").optional(),
})

export const updateKnowledgeBaseSchema = createKnowledgeBaseSchema.partial()

export type CreateKnowledgeBaseInput = z.infer<typeof createKnowledgeBaseSchema>
export type UpdateKnowledgeBaseInput = z.infer<typeof updateKnowledgeBaseSchema>
