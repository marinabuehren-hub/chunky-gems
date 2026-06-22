import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  message: z.string().min(10).max(5000)
});

export const customOrderSchema = contactSchema.extend({
  phone: z.string().max(60).optional(),
  description: z.string().min(20).max(8000),
  budget: z.string().max(80),
  preferredDate: z.string().max(80).optional(),
  references: z.array(z.string().url()).optional()
});
