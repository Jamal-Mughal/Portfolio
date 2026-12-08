import type { PortfolioData } from "@/types/portfolio";
import TechIcon from "./TechIcon";
import Reveal from "./Reveal";

export default function WorkWithSection({ techCategories }: { techCategories: PortfolioData["techCategories"] }) {
  return (
    <section id="work-with" className="w-full max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Work With</h2>
      <p className="mt-2 max-w-xl text-sm text-muted">
        Where and how I actually use these technologies, tools and platforms.
      </p>

      <div className="mt-8 space-y-10">
        {techCategories.map((category, ci) => (
          <Reveal key={category.id} delay={ci * 60}>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-accent">{category.name}</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {category.technologies.map((tech) => (
                  <div
                    key={tech.id}
                    className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
                  >
                    <TechIcon name={tech.name} className="mt-0.5 h-6 w-6 shrink-0 text-muted transition-colors duration-300 group-hover:text-accent" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{tech.name}</p>
                      {tech.description ? <p className="mt-1 text-xs text-muted">{tech.description}</p> : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
