import { getPortfolioData } from "@/lib/data/portfolio";
import PageShell from "@/components/templates/template-1/PageShell";
import BlogSection from "@/components/templates/template-1/BlogSection";

export default async function BlogPage() {
  const data = await getPortfolioData();
  return (
    <PageShell profile={data.profile} skillCategories={data.skillCategories}>
      <BlogSection posts={data.blogPosts} />
    </PageShell>
  );
}

