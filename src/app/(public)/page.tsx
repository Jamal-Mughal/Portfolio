import { getPortfolioData } from "@/lib/data/portfolio";
import { getActiveTemplate } from "@/lib/templates/resolver";
import Template1 from "@/components/templates/template-1";

export default async function Home() {
  const data = await getPortfolioData();
  const activeTemplate = getActiveTemplate();

  if (activeTemplate === "template-1") {
    return <Template1 data={data} />;
  }

  return <Template1 data={data} />;
}
