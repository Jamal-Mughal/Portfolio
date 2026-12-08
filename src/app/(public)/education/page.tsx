import { getPortfolioData } from "@/lib/data/portfolio";
import PageShell from "@/components/templates/template-1/PageShell";
import EducationSection from "@/components/templates/template-1/EducationSection";

export default async function EducationPage() {
  const data = await getPortfolioData();
  return (
    <PageShell profile={data.profile} skillCategories={data.skillCategories}>
      <EducationSection education={data.education} />
    </PageShell>
  );
}

