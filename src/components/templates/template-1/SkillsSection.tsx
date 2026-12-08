import type { PortfolioData } from "@/types/portfolio";

export default function SkillsSection({ skillCategories }: { skillCategories: PortfolioData["skillCategories"] }) {
  return (
    <section id="skills" className="w-full max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Skills</h2>
      <div className="mt-8 columns-1 gap-5 sm:columns-2">
        {skillCategories.map((category) => (
          <div
            key={category.id}
            className="mb-5 inline-block w-full break-inside-avoid rounded-xl border border-border bg-card p-5 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
              {category.name}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {category.skills.map((skill) => (
                <span key={skill.id} className="rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs text-foreground">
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
