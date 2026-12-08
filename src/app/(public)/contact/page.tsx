import { getPortfolioData } from "@/lib/data/portfolio";
import PageShell from "@/components/templates/template-1/PageShell";
import ContactSection from "@/components/templates/template-1/ContactSection";

export default async function ContactPage() {
  const data = await getPortfolioData();
  return (
    <PageShell profile={data.profile} skillCategories={data.skillCategories}>
      <ContactSection profile={data.profile} />
    </PageShell>
  );
}

