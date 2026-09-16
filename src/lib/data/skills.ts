import { prisma } from "@/lib/prisma";

export async function getSkillCategories() {
  return prisma.skillCategory.findMany({
    orderBy: { order: "asc" },
    include: {
      skills: {
        where: { isActive: true },
        orderBy: { order: "asc" },
      },
    },
  });
}
