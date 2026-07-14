import { z } from "zod"

export const NOTE_TEMPLATES = {
  blank: "",
  meeting: "# Meeting Notes\n\n**Date:** \n**Attendees:** \n\n## Agenda\n\n- \n\n## Discussion\n\n- \n\n## Action Items\n\n- [ ] \n\n## Next Steps\n\n",
  brainstorm: "# Brainstorm\n\n**Topic:** \n\n## Ideas\n\n- \n\n## Pros & Cons\n\n### Pros\n- \n\n### Cons\n- \n\n## Decision\n\n",
  retrospective: "# Retrospective\n\n**Sprint/Period:** \n\n## What went well\n\n- \n\n## What could improve\n\n- \n\n## Action items\n\n- [ ] \n",
  research: "# Research\n\n**Topic:** \n\n## Summary\n\n\n\n## Findings\n\n- \n\n## Sources\n\n- \n\n## Recommendations\n\n",
} as const

export type NoteTemplateKey = keyof typeof NOTE_TEMPLATES

const TEMPLATE_KEYS = Object.keys(NOTE_TEMPLATES) as [string, ...string[]]

export const CreateNoteSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters").max(200, "Title must be at most 200 characters"),
  content: z.string().max(50000, "Content must be at most 50,000 characters").optional(),
  projectId: z.string().min(1, "Project is required"),
  template: z.enum(TEMPLATE_KEYS).optional(),
})

export const UpdateNoteSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters").max(200, "Title must be at most 200 characters").optional(),
  content: z.string().max(50000, "Content must be at most 50,000 characters").optional(),
})

export type CreateNoteInput = z.infer<typeof CreateNoteSchema>
export type UpdateNoteInput = z.infer<typeof UpdateNoteSchema>
