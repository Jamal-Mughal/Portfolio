import { prisma } from "@/lib/prisma";

export async function getBlogPosts() {
  return prisma.blogPost.findMany({
    where: { isPublished: true },
    orderBy: { order: "asc" },
  });
}
