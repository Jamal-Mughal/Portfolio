import { getPortfolioData } from "@/lib/data/portfolio";
import PageShell from "@/components/templates/template-1/PageShell";
import AboutSection from "@/components/templates/template-1/AboutSection";

export default async function AboutPage() {
  const data = await getPortfolioData();
  return (
    <PageShell profile={data.profile}>
      <AboutSection profile={data.profile} />
    </PageShell>
  );
}
