import Link from "next/link";
import type { PortfolioData } from "@/types/portfolio";

export default function ExperiencePreview({ experiences }: { experiences: PortfolioData["experiences"] }) {
  if (!experiences || experiences.length === 0) return null;

  const recent = experiences[0];

  return (
    <section className="w-full max-w-4xl px-6 py-14">
      <h2 className="text-xl font-semibold text-foreground sm:text-2xl">Experience</h2>
      <div className="mt-6 rounded-xl border border-border bg-card p-6 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5">
        <h3 className="text-base font-medium text-foreground">{recent.role}</h3>
        <p className="mt-1 text-sm font-medium text-accent">{recent.company}</p>
      </div>
      <Link href="/experience" className="mt-6 inline-block text-sm font-medium text-accent hover:opacity-80">
        View Experience →
      </Link>
    </section>
  );
}
