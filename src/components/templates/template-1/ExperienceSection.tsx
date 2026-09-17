import type { PortfolioData } from "@/types/portfolio";

function formatDate(date: Date) {
  return new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export default function ExperienceSection({
  experiences,
}: {
  experiences: PortfolioData["experiences"];
}) {
  if (!experiences || experiences.length === 0) return null;

  return (
    <section id="experience" className="w-full max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Experience</h2>
      <div className="mt-8 flex flex-col gap-5">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="group rounded-xl border border-border bg-card p-6 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 className="text-lg font-medium text-foreground">{exp.role}</h3>
              <span className="text-sm text-muted">
                {formatDate(exp.startDate)} —{" "}
                {exp.isCurrent ? "Present" : exp.endDate ? formatDate(exp.endDate) : ""}
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-accent">{exp.company}</p>
            {exp.location ? (<p className="mt-1 text-sm text-muted">{exp.location}</p>) : null}
            {exp.description ? (<p className="mt-3 text-sm text-muted">{exp.description}</p>) : null}
            {exp.highlights && exp.highlights.length > 0 ? (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
                {exp.highlights.map((h, i) => (<li key={i}>{h}</li>))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
