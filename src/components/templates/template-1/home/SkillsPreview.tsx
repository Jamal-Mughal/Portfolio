import type { IconType } from "react-icons";
import { FaBug, FaCogs, FaExchangeAlt, FaMobileAlt } from "react-icons/fa";
import type { PortfolioData } from "@/types/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "../Reveal";

const groups: { title: string; icon: IconType; names: string[] }[] = [
  { title: "QA & Testing", icon: FaBug, names: ["Manual Testing", "Functional Testing", "Regression Testing", "Mobile Application Testing", "Web Application Testing"] },
  { title: "Automation", icon: FaCogs, names: ["Automation Testing", "Cypress"] },
  { title: "API", icon: FaExchangeAlt, names: ["Postman", "REST API Testing", "Swagger"] },
  { title: "Mobile", icon: FaMobileAlt, names: ["React Native", "Expo CLI", "React Navigation"] },
];

export default function SkillsPreview({ skillCategories }: { skillCategories: PortfolioData["skillCategories"] }) {
  const available = new Set(skillCategories.flatMap((c) => c.skills.map((s) => s.name)));
  const visible = groups
    .map((g) => ({ ...g, names: g.names.filter((n) => available.has(n)) }))
    .filter((g) => g.names.length > 0);

  return (
    <section className="w-full max-w-5xl px-6 py-14">
      <SectionHeader title="Skills" href="/skills" linkLabel="View All Skills" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {visible.map((group, i) => {
          const Icon = group.icon;
          return (
            <Reveal key={group.title} delay={i * 70} className="h-full">
              <div className="h-full rounded-xl border border-border bg-card p-5 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-foreground">{group.title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.names.map((name) => (
                    <span key={name} className="rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs text-foreground">{name}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
