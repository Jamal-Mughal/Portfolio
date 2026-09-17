import Link from "next/link";
import type { PortfolioData } from "@/types/portfolio";

export default function SkillsPreview({
  skillCategories,
}: {
  skillCategories: PortfolioData["skillCategories"];
}) {
  if (!skillCategories || skillCategories.length === 0) return null;

  const featured = skillCategories.slice(0, 2);

  return (
    <section className="w-full max-w-4xl px-6 py-14">
      <h2 className="text-xl font-semibold text-foreground sm:text-2xl">Skills</h2>
      <div className="mt-6 grid items-start gap-5 sm:grid-cols-2">
        {featured.map((cat) => (
          <div key={cat.id} className="rounded-xl border border-border bg-surface p-5 shadow-sm shadow-black/10 transition-all duration-300 hover:border-accent/40">
            <h3 className="text-sm font-medium text-foreground">{cat.name}</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {cat.skills.slice(0, 6).map((skill) => (
                <span key={skill.id} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted">{skill.name}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Link href="/skills" className="mt-6 inline-block text-sm font-medium text-accent hover:opacity-80">
        View All Skills →
      </Link>
    </section>
  );
}
