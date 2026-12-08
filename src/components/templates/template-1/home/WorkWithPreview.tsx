import type { PortfolioData } from "@/types/portfolio";
import TechIcon from "../TechIcon";
import SectionHeader from "./SectionHeader";
import Reveal from "../Reveal";

export default function WorkWithPreview({ techCategories }: { techCategories: PortfolioData["techCategories"] }) {
  const featured = techCategories.filter((c) => c.technologies.length > 0).slice(0, 4);
  if (featured.length === 0) return null;

  return (
    <section className="w-full max-w-5xl px-6 py-14">
      <SectionHeader title="Work With" href="/work-with" linkLabel="Explore My Stack" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {featured.map((category, i) => (
          <Reveal key={category.id} delay={i * 70} className="h-full">
            <div className="h-full rounded-xl border border-border bg-card p-5 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-accent">{category.name}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.technologies.slice(0, 5).map((tech) => (
                  <span key={tech.id} className="flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-xs text-foreground">
                    <TechIcon name={tech.name} className="h-3.5 w-3.5 text-accent" />
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
