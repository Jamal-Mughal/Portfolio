import { z } from "zod";

export const experienceSchema = z.object({
  company: z.string().trim().min(1, "Company is required").max(120),
  role: z.string().trim().min(1, "Role is required").max(120),
  location: z.string().trim().max(120).optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
  isCurrent: z.boolean().default(false),
  description: z.string().trim().max(2000).optional(),
  highlights: z.array(z.string().trim().min(1)).default([]),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export type ExperienceInput = z.infer<typeof experienceSchema>;
