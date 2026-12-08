import type { PortfolioData } from "@/types/portfolio";
import Reveal from "./Reveal";

function fmt(date: Date) {
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

function groupHighlights(highlights: string[]) {
  const groups: { heading: string | null; items: string[] }[] = [];
  for (const line of highlights) {
    if (line.startsWith("## ")) {
      groups.push({ heading: line.slice(3), items: [] });
    } else if (groups.length > 0) {
      groups[groups.length - 1].items.push(line);
    } else {
      groups.push({ heading: null, items: [line] });
    }
  }
  return groups;
}

export default function ExperienceSection({ experiences }: { experiences: PortfolioData["experiences"] }) {
  const sorted = [...experiences].sort(
    (a, b) => Number(b.isCurrent) - Number(a.isCurrent) || b.startDate.getTime() - a.startDate.getTime()
  );

  return (
    <section id="experience" className="w-full max-w-4xl px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">Experience</p>
      <h2 className="mt-1 text-2xl font-semibold text-foreground sm:text-3xl">Where I've Worked</h2>
      <div className="mt-8 space-y-6">
        {sorted.map((exp, i) => {
          const groups = groupHighlights(exp.highlights);
          return (
            <Reveal key={exp.id} delay={i * 80}>
              <article className="rounded-xl border border-border bg-card p-6 shadow-sm shadow-black/10 transition-all duration-300 hover:border-accent/30 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                  {exp.isCurrent ? (
                    <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">Current</span>
                  ) : null}
                </div>
                <p className="mt-1 text-sm text-muted">
                  {exp.company}
                  {exp.location ? ` · ${exp.location}` : ""} · {fmt(exp.startDate)} — {exp.isCurrent ? "Present" : exp.endDate ? fmt(exp.endDate) : ""}
                </p>

                <div className="mt-6 space-y-5">
                  {groups.map((g, gi) => (
                    <div key={gi}>
                      {g.heading ? (
                        <p className="text-xs font-semibold uppercase tracking-wide text-accent">{g.heading}</p>
                      ) : null}
                      <ul className="mt-2 space-y-1.5">
                        {g.items.map((item, ii) => (
                          <li key={ii} className="flex gap-2 text-sm leading-relaxed text-muted">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}


