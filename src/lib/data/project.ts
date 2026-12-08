import { prisma } from "@/lib/prisma";

export async function getProjects() {
  return prisma.project.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
    include: {
      technologies: {
        where: { isActive: true },
        orderBy: { order: "asc" },
      },
    },
  });
}
