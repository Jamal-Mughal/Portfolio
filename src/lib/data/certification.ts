import { prisma } from "@/lib/prisma";

export async function getCertifications() {
  return prisma.certification.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });
}
