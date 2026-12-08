import { getPortfolioData } from "@/lib/data/portfolio";
import PageShell from "@/components/templates/template-1/PageShell";
import ProjectsSection from "@/components/templates/template-1/ProjectsSection";

export default async function ProjectsPage() {
  const data = await getPortfolioData();
  return (
    <PageShell profile={data.profile} skillCategories={data.skillCategories}>
      <ProjectsSection projects={data.projects} />
    </PageShell>
  );
}

