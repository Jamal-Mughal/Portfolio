import { getPortfolioData } from "@/lib/data/portfolio";
import PageShell from "@/components/templates/template-1/PageShell";
import WorkWithSection from "@/components/templates/template-1/WorkWithSection";

export default async function WorkWithPage() {
  const data = await getPortfolioData();
  return (
    <PageShell profile={data.profile} skillCategories={data.skillCategories}>
      <WorkWithSection techCategories={data.techCategories} />
    </PageShell>
  );
}

