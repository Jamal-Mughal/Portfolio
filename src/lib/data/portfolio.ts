import { getProfile } from "@/lib/data/profile";
import { getSkillCategories } from "@/lib/data/skills";
import { getExperiences } from "@/lib/data/experience";
import { getProjects } from "@/lib/data/project";
import { getEducation } from "@/lib/data/education";
import { getCertifications } from "@/lib/data/certification";
import type { PortfolioData } from "@/types/portfolio";

export async function getPortfolioData(): Promise<PortfolioData> {
  const [profile, skillCategories, experiences, projects, education, certifications] = await Promise.all([
    getProfile(),
    getSkillCategories(),
    getExperiences(),
    getProjects(),
    getEducation(),
    getCertifications(),
  ]);

  return { profile, skillCategories, experiences, projects, education, certifications };
}
