import { z } from "zod";

export const ProjectStatus = {
  ACTIVE: "ACTIVE",
  COMPLETED: "COMPLETED",
  ON_HOLD: "ON_HOLD",
  CANCELLED: "CANCELLED",
} as const;

export const PROJECT_STATUS_CONFIG = {
  ACTIVE: { label: "Active", variant: "success" as const },
  COMPLETED: { label: "Completed", variant: "default" as const },
  ON_HOLD: { label: "On Hold", variant: "secondary" as const },
  CANCELLED: { label: "Cancelled", variant: "destructive" as const },
} as const;

export const projectStatusSchema = z.enum([
  ProjectStatus.ACTIVE,
  ProjectStatus.COMPLETED,
  ProjectStatus.ON_HOLD,
  ProjectStatus.CANCELLED,
]);

export const createProjectSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters.").max(100, "Name must be at most 100 characters."),
  description: z.string().max(2000, "Description must be at most 2000 characters.").optional().or(z.literal("")),
  status: projectStatusSchema.default(ProjectStatus.ACTIVE),
  clientId: z.string().optional().or(z.literal("")),
});

export const updateProjectSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters.").max(100, "Name must be at most 100 characters.").optional(),
  description: z.string().max(2000, "Description must be at most 2000 characters.").optional(),
  status: projectStatusSchema.optional(),
  clientId: z.string().optional(),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
export type ProjectStatus = (typeof ProjectStatus)[keyof typeof ProjectStatus];

export type ProjectData = {
  id: string
  name: string
  description: string | null
  status: ProjectStatus
  clientId: string | null
  client?: { id: string; name: string } | null
  userId: string
  createdAt: Date
  updatedAt: Date
}
