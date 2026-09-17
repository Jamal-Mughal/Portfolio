import { z } from "zod";

export const educationSchema = z.object({
  degree: z.string().trim().min(1, "Degree is required").max(150),
  institution: z.string().trim().min(1, "Institution is required").max(150),
  location: z.string().trim().max(120).optional(),
  startYear: z.number().int().min(1950).max(2100),
  endYear: z.number().int().min(1950).max(2100).optional(),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export type EducationInput = z.infer<typeof educationSchema>;
