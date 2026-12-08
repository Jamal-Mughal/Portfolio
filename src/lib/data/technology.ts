import { prisma } from "@/lib/prisma";

export async function getTechCategories() {
  return prisma.techCategory.findMany({
    orderBy: { order: "asc" },
    include: {
      technologies: {
        where: { isActive: true },
        orderBy: { order: "asc" },
      },
    },
  });
}
