import { z } from "zod";

const email = z
  .string()
  .trim()
  .toLowerCase()
  .email()
  .max(120);

const shortText = (max: number) => z.string().trim().min(1).max(max);

export const leadSchema = z.object({
  email,
  source: z.enum(["inner-circle", "shop", "landing", "groqbot", "agent"]),
  name: z.string().trim().max(80).optional(),
});

export const collabSchema = z.object({
  brandName: shortText(80),
  email,
  budget: z.enum(["under-2k", "2k-10k", "10k-plus", "trade"]),
  message: shortText(1200),
});

export const checkoutItemSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  qty: z.number().int().min(1).max(6),
  size: z.string().trim().max(16).optional(),
  color: z.string().trim().max(24).optional(),
});

export const checkoutSchema = z.object({
  email,
  items: z.array(checkoutItemSchema).min(1).max(12),
});

export const agentLeadSchema = leadSchema;

export type LeadInput = z.infer<typeof leadSchema>;
export type CollabInput = z.infer<typeof collabSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
