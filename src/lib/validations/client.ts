import { z } from "zod";

export const ClientStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  LEAD: "LEAD",
} as const;

export const CLIENT_STATUS_CONFIG = {
  ACTIVE: { label: "Active", variant: "success" as const },
  INACTIVE: { label: "Inactive", variant: "secondary" as const },
  LEAD: { label: "Lead", variant: "default" as const },
} as const;

export const clientStatusSchema = z.enum([
  ClientStatus.ACTIVE,
  ClientStatus.INACTIVE,
  ClientStatus.LEAD,
]);

export const createClientSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters.").max(100, "Name must be at most 100 characters."),
  email: z.string().email("Please enter a valid email address.").optional().or(z.literal("")),
  phone: z.string().max(20, "Phone must be at most 20 characters.").optional().or(z.literal("")),
  company: z.string().max(100, "Company must be at most 100 characters.").optional().or(z.literal("")),
  status: clientStatusSchema.default(ClientStatus.ACTIVE),
  notes: z.string().max(2000, "Notes must be at most 2000 characters.").optional().or(z.literal("")),
});

export const updateClientSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters.").max(100, "Name must be at most 100 characters.").optional(),
  email: z.string().email("Please enter a valid email address.").optional(),
  phone: z.string().max(20, "Phone must be at most 20 characters.").optional(),
  company: z.string().max(100, "Company must be at most 100 characters.").optional(),
  status: clientStatusSchema.optional(),
  notes: z.string().max(2000, "Notes must be at most 2000 characters.").optional(),
});

export type CreateClientInput = z.infer<typeof createClientSchema>;
export type UpdateClientInput = z.infer<typeof updateClientSchema>;
export type ClientStatus = (typeof ClientStatus)[keyof typeof ClientStatus];

export type ClientData = {
  id: string
  name: string
  email: string | null
  phone: string | null
  company: string | null
  status: ClientStatus
  notes: string | null
  createdAt: Date
}
