import { getPortfolioData } from "@/lib/data/portfolio";
import PageShell from "@/components/templates/template-1/PageShell";
import CertificationsSection from "@/components/templates/template-1/CertificationsSection";

export default async function CertificationsPage() {
  const data = await getPortfolioData();
  return (
    <PageShell profile={data.profile} skillCategories={data.skillCategories}>
      <CertificationsSection certifications={data.certifications} />
    </PageShell>
  );
}

