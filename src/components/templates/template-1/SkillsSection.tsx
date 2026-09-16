import type { PortfolioData } from "@/types/portfolio";

export default function SkillsSection({ skillCategories }: { skillCategories: PortfolioData["skillCategories"] }) {
  return (
    <section id="skills" className="w-full max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Skills</h2>
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        {skillCategories.map((category) => (
          <div key={category.id} className="rounded-lg border border-border bg-surface p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
              {category.name}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span key={skill.id} className="rounded-full border border-border bg-surface-elevated px-3 py-1 text-sm text-foreground">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
