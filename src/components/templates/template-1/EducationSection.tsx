import type { PortfolioData } from "@/types/portfolio";

export default function EducationSection({
  education,
}: {
  education: PortfolioData["education"];
}) {
  if (!education || education.length === 0) return null;

  return (
    <section id="education" className="w-full max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Education</h2>
      <div className="mt-8 flex flex-col gap-4">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="group rounded-xl border border-border bg-card p-6 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 className="text-base font-medium text-foreground">{edu.degree}</h3>
              <span className="text-sm text-muted">
                {edu.startYear}{edu.endYear ? ` – ${edu.endYear}` : ""}
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-accent">{edu.institution}</p>
            {edu.location ? (<p className="mt-1 text-sm text-muted">{edu.location}</p>) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
