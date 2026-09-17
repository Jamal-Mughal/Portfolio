import { prisma } from "@/lib/prisma";

export async function getEducation() {
  return prisma.education.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });
}
