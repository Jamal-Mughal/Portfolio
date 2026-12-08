import type { PortfolioData } from "@/types/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "../Reveal";

function fmt(date: Date) {
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

export default function ExperiencePreview({ experiences }: { experiences: PortfolioData["experiences"] }) {
  const sorted = [...experiences].sort(
    (a, b) => Number(b.isCurrent) - Number(a.isCurrent) || b.startDate.getTime() - a.startDate.getTime()
  );
  if (sorted.length === 0) return null;

  return (
    <section className="w-full max-w-5xl px-6 py-14">
      <SectionHeader kicker="Experience" title="Where I've Worked" href="/experience" linkLabel="View Full Experience" />
      <ol className="mt-6 space-y-5 border-l border-border pl-6">
        {sorted.map((exp, i) => (
          <li key={exp.id} className="relative">
            <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-accent bg-background" aria-hidden="true" />
            <Reveal delay={i * 80}>
              <div className="flex min-h-[140px] flex-col justify-center rounded-xl border border-border bg-card p-5 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-foreground">{exp.role}</h3>
                  {exp.isCurrent ? <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">Current</span> : null}
                </div>
                <p className="mt-1 text-sm text-muted">
                  {exp.company} · {fmt(exp.startDate)} — {exp.isCurrent ? "Present" : exp.endDate ? fmt(exp.endDate) : ""}
                </p>
                {exp.highlights.find((h) => !h.startsWith("## ")) ? (
                  <p className="mt-3 line-clamp-2 text-sm text-muted">{exp.highlights.find((h) => !h.startsWith("## "))}</p>
                ) : null}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
