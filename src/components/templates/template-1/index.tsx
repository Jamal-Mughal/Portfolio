import type { PortfolioData } from "@/types/portfolio";
import Navbar from "./Navbar";
import Hero from "./Hero";
import AboutSection from "./AboutSection";
import SkillsSection from "./SkillsSection";
import ExperienceSection from "./ExperienceSection";
import ProjectsSection from "./ProjectsSection";
import EducationSection from "./EducationSection";
import CertificationsSection from "./CertificationsSection";
import ContactSection from "./ContactSection";

export default function Template1({ data }: { data: PortfolioData }) {
  return (
    <>
      <Navbar profile={data.profile} />
      <main className="flex flex-1 flex-col items-center bg-background">
        <Hero profile={data.profile} />
        <AboutSection profile={data.profile} />
        <SkillsSection skillCategories={data.skillCategories} />
        <ExperienceSection experiences={data.experiences} />
        <ProjectsSection projects={data.projects} />
        <EducationSection education={data.education} />
        <CertificationsSection certifications={data.certifications} />
        <ContactSection profile={data.profile} />
      </main>
    </>
  );
}
