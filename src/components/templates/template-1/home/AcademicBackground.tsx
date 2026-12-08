import type { PortfolioData } from "@/types/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "../Reveal";

export default function AcademicBackground({
  education,
}: {
  education: PortfolioData["education"];
}) {
  if (!education || education.length === 0) return null;

  return (
    <section className="w-full max-w-5xl px-6 py-14">
      <SectionHeader kicker="Education" title="Academic Background" />
      <ol className="mt-6 space-y-5 border-l border-border pl-6">
        {education.map((edu, i) => (
          <li key={edu.id} className="relative">
            <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-accent bg-background" aria-hidden="true" />
            <Reveal delay={i * 80}>
              <div className="flex min-h-[140px] flex-col justify-center rounded-xl border border-border bg-card p-5 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5">
                <h3 className="text-base font-semibold text-foreground">{edu.degree}</h3>
                <p className="mt-1 text-sm text-muted">
                  {edu.institution}{edu.location ? ` · ${edu.location}` : ""}
                </p>
                <p className="mt-3 text-sm font-medium text-accent">
                  {edu.startYear} – {edu.endYear ?? "Present"}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
