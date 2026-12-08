import { getProfile } from "@/lib/data/profile";
import { getSkillCategories } from "@/lib/data/skills";
import { getExperiences } from "@/lib/data/experience";
import { getProjects } from "@/lib/data/project";
import { getEducation } from "@/lib/data/education";
import { getCertifications } from "@/lib/data/certification";
import { getTechCategories } from "@/lib/data/technology";
import { getBlogPosts } from "@/lib/data/blog";
import type { PortfolioData } from "@/types/portfolio";

export async function getPortfolioData(): Promise<PortfolioData> {
  const [profile, skillCategories, experiences, projects, education, certifications, techCategories, blogPosts] =
    await Promise.all([
      getProfile(),
      getSkillCategories(),
      getExperiences(),
      getProjects(),
      getEducation(),
      getCertifications(),
      getTechCategories(),
      getBlogPosts(),
    ]);

  return { profile, skillCategories, experiences, projects, education, certifications, techCategories, blogPosts };
}
