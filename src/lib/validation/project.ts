import { z } from "zod";

export const projectSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(150),
  description: z.string().trim().max(2000).optional(),
  highlights: z.array(z.string().trim().min(1)).default([]),
  techStack: z.array(z.string().trim().min(1)).default([]),
  imageUrl: z.string().trim().url().optional(),
  liveUrl: z.string().trim().url().optional(),
  repoUrl: z.string().trim().url().optional(),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export type ProjectInput = z.infer<typeof projectSchema>;
