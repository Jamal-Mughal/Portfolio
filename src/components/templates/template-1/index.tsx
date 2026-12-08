import type { PortfolioData } from "@/types/portfolio";
import PageShell from "./PageShell";
import Hero from "./Hero";
import QuickHighlights from "./home/QuickHighlights";
import AboutPreview from "./home/AboutPreview";
import SkillsPreview from "./home/SkillsPreview";
import WorkWithPreview from "./home/WorkWithPreview";
import ProjectsPreview from "./home/ProjectsPreview";
import ExperiencePreview from "./home/ExperiencePreview";
import AcademicBackground from "./home/AcademicBackground";
import CertificationsPreview from "./home/CertificationsPreview";
import CtaSection from "./home/CtaSection";

export default function Template1({ data }: { data: PortfolioData }) {
  return (
    <PageShell profile={data.profile} skillCategories={data.skillCategories}>
      <Hero profile={data.profile} />
      <QuickHighlights experiences={data.experiences} education={data.education} skillCategories={data.skillCategories} />
      <AboutPreview profile={data.profile} />
      <SkillsPreview skillCategories={data.skillCategories} />
      <WorkWithPreview techCategories={data.techCategories} />
      <ProjectsPreview projects={data.projects} />
      <ExperiencePreview experiences={data.experiences} />
      <AcademicBackground education={data.education} />
      <CertificationsPreview certifications={data.certifications} />
      <CtaSection />
    </PageShell>
  );
}

