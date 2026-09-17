import type { PortfolioData } from "@/types/portfolio";

export default function ProjectsSection({
  projects,
}: {
  projects: PortfolioData["projects"];
}) {
  if (!projects || projects.length === 0) return null;

  return (
    <section id="projects" className="w-full max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Projects</h2>
      <div className="mt-8 flex flex-col gap-5">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="group rounded-xl border border-border bg-card p-6 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            <h3 className="text-lg font-medium text-foreground">{proj.title}</h3>

            {proj.description ? (<p className="mt-2 text-sm text-muted">{proj.description}</p>) : null}

            {proj.techStack && proj.techStack.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {proj.techStack.map((tech) => (
                  <span key={tech} className="rounded-full border border-accent/40 px-3 py-1 text-xs text-accent">{tech}</span>
                ))}
              </div>
            ) : null}

            {proj.highlights && proj.highlights.length > 0 ? (
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted">
                {proj.highlights.map((h, i) => (<li key={i}>{h}</li>))}
              </ul>
            ) : null}

            {(proj.liveUrl || proj.repoUrl) ? (
              <div className="mt-4 flex flex-wrap gap-3">
                {proj.liveUrl ? (<a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:opacity-90">Live Demo</a>) : null}
                {proj.repoUrl ? (<a href={proj.repoUrl} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent">Source Code</a>) : null}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
