import { z } from "zod";

export const skillCategorySchema = z.object({
  name: z.string().trim().min(1, "Category name is required").max(60),
  order: z.number().int().default(0),
});

export const skillSchema = z.object({
  name: z.string().trim().min(1, "Skill name is required").max(80),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
  categoryId: z.string().min(1, "A category must be selected"),
});

export type SkillCategoryInput = z.infer<typeof skillCategorySchema>;
export type SkillInput = z.infer<typeof skillSchema>;
