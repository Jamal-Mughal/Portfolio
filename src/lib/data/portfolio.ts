import { getProfile } from "@/lib/data/profile";
import { getSkillCategories } from "@/lib/data/skills";
import { getExperiences } from "@/lib/data/experience";
import { getProjects } from "@/lib/data/project";
import type { PortfolioData } from "@/types/portfolio";

export async function getPortfolioData(): Promise<PortfolioData> {
  const [profile, skillCategories, experiences, projects] = await Promise.all([
    getProfile(),
    getSkillCategories(),
    getExperiences(),
    getProjects(),
  ]);

  return { profile, skillCategories, experiences, projects };
}
