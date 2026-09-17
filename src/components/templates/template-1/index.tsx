import type { PortfolioData } from "@/types/portfolio";
import PageShell from "./PageShell";
import Hero from "./Hero";
import AboutPreview from "./home/AboutPreview";
import SkillsPreview from "./home/SkillsPreview";
import ProjectsPreview from "./home/ProjectsPreview";
import ExperiencePreview from "./home/ExperiencePreview";
import CtaSection from "./home/CtaSection";

export default function Template1({ data }: { data: PortfolioData }) {
  return (
    <PageShell profile={data.profile}>
      <Hero profile={data.profile} />
      <AboutPreview profile={data.profile} />
      <SkillsPreview skillCategories={data.skillCategories} />
      <ProjectsPreview projects={data.projects} />
      <ExperiencePreview experiences={data.experiences} />
      <CtaSection />
    </PageShell>
  );
}
