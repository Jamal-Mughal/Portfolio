import { prisma } from "@/lib/prisma";

export async function getExperiences() {
  return prisma.experience.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });
}
