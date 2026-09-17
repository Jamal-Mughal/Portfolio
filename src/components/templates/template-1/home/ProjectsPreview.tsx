import Link from "next/link";
import type { PortfolioData } from "@/types/portfolio";

export default function ProjectsPreview({ projects }: { projects: PortfolioData["projects"] }) {
  if (!projects || projects.length === 0) return null;

  const featured = projects[0];

  return (
    <section className="w-full max-w-4xl px-6 py-14">
      <h2 className="text-xl font-semibold text-foreground sm:text-2xl">Featured Project</h2>
      <div className="mt-6 rounded-xl border border-border bg-card p-6 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5">
        <h3 className="text-lg font-medium text-foreground">{featured.title}</h3>
        {featured.description ? (<p className="mt-2 text-sm text-muted">{featured.description}</p>) : null}
        {featured.techStack && featured.techStack.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {featured.techStack.map((tech) => (
              <span key={tech} className="rounded-full border border-accent/40 px-3 py-1 text-xs text-accent">{tech}</span>
            ))}
          </div>
        ) : null}
      </div>
      <Link href="/projects" className="mt-6 inline-block text-sm font-medium text-accent hover:opacity-80">
        View All Projects →
      </Link>
    </section>
  );
}
