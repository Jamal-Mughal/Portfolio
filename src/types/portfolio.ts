import type { Profile, SkillCategory, Skill, Experience, Project, Education, Certification, TechCategory, Technology, BlogPost } from "@/generated/prisma/client";

export type SkillCategoryWithSkills = SkillCategory & { skills: Skill[] };
export type TechCategoryWithTechnologies = TechCategory & { technologies: Technology[] };
export type ProjectWithTechnologies = Project & { technologies: Technology[] };

export type PortfolioData = {
  profile: Profile | null;
  skillCategories: SkillCategoryWithSkills[];
  experiences: Experience[];
  projects: ProjectWithTechnologies[];
  education: Education[];
  certifications: Certification[];
  techCategories: TechCategoryWithTechnologies[];
  blogPosts: BlogPost[];
};
