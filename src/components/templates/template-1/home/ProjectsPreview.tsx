import Link from "next/link";
import { FaArrowRight, FaCode, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import type { PortfolioData } from "@/types/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "../Reveal";

export default function ProjectsPreview({ projects }: { projects: PortfolioData["projects"] }) {
  const featured = projects.slice(0, 2);
  if (featured.length === 0) return null;

  return (
    <section className="w-full max-w-5xl px-6 py-14">
      <SectionHeader title="Featured Projects" href="/projects" linkLabel="View All Projects" />
      <div className={`mt-6 grid gap-5 ${featured.length > 1 ? "md:grid-cols-2" : ""}`}>
        {featured.map((project, i) => (
          <Reveal key={project.id} delay={i * 80} className="h-full">
            <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5">
              <div className="flex h-36 items-center justify-center bg-linear-to-br from-accent/15 via-surface-elevated to-accent-secondary/10">
                {project.imageUrl ? <img src={project.imageUrl} alt={project.title} className="h-full w-full object-cover" /> : <FaCode className="h-10 w-10 text-accent/70" aria-hidden="true" />}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-semibold text-foreground">{project.title}</h3>
                {project.description ? <p className="mt-2 line-clamp-3 text-sm text-muted">{project.description}</p> : null}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="rounded-full border border-border bg-surface-elevated px-2.5 py-1 text-xs text-foreground">{tech}</span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <Link href="/projects" className="group flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
                    View Project
                    <FaArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <div className="flex gap-3 text-muted">
                    {project.repoUrl ? <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" aria-label="Source code" className="hover:text-accent"><FaGithub className="h-4 w-4" /></a> : null}
                    {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Live demo" className="hover:text-accent"><FaExternalLinkAlt className="h-4 w-4" /></a> : null}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
