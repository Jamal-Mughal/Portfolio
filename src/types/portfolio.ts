import type { Profile, SkillCategory, Skill, Experience, Project, Education, Certification } from "@/generated/prisma/client";

export type SkillCategoryWithSkills = SkillCategory & { skills: Skill[] };

export type PortfolioData = {
  profile: Profile | null;
  skillCategories: SkillCategoryWithSkills[];
  experiences: Experience[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
};
