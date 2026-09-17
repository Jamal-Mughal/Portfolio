import { z } from "zod";

export const certificationSchema = z.object({
  name: z.string().trim().min(1, "Certification name is required").max(150),
  issuer: z.string().trim().min(1, "Issuer is required").max(150),
  year: z.number().int().min(1950).max(2100),
  credentialUrl: z.string().trim().url().optional(),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export type CertificationInput = z.infer<typeof certificationSchema>;
