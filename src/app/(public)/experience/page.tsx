import { getPortfolioData } from "@/lib/data/portfolio";
import PageShell from "@/components/templates/template-1/PageShell";
import ExperienceSection from "@/components/templates/template-1/ExperienceSection";

export default async function ExperiencePage() {
  const data = await getPortfolioData();
  return (
    <PageShell profile={data.profile} skillCategories={data.skillCategories}>
      <ExperienceSection experiences={data.experiences} />
    </PageShell>
  );
}

