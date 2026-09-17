import { getPortfolioData } from "@/lib/data/portfolio";
import PageShell from "@/components/templates/template-1/PageShell";
import SkillsSection from "@/components/templates/template-1/SkillsSection";

export default async function SkillsPage() {
  const data = await getPortfolioData();
  return (
    <PageShell profile={data.profile}>
      <SkillsSection skillCategories={data.skillCategories} />
    </PageShell>
  );
}
