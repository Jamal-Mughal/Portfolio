import type { IconType } from "react-icons";
import { FaBriefcase, FaCheckCircle, FaCogs, FaLaptopCode, FaGraduationCap } from "react-icons/fa";
import type { PortfolioData } from "@/types/portfolio";
import Reveal from "../Reveal";

type Highlight = { icon: IconType; value: string; label: string };

function monthsSince(date: Date) {
  const now = new Date();
  return Math.max(0, (now.getUTCFullYear() - date.getUTCFullYear()) * 12 + (now.getUTCMonth() - date.getUTCMonth()));
}

export default function QuickHighlights({
  experiences,
  education,
  skillCategories,
}: {
  experiences: PortfolioData["experiences"];
  education: PortfolioData["education"];
  skillCategories: PortfolioData["skillCategories"];
}) {
  const allSkills = skillCategories.flatMap((c) => c.skills.map((s) => s.name));
  const has = (...names: string[]) => names.every((n) => allSkills.includes(n));
  const current = experiences.find((e) => e.isCurrent);
  const edu = education[0];
  const degreeShort = edu?.degree.match(/\(([^)]+)\)/)?.[1] ?? edu?.degree;

  const items: Highlight[] = [];
  if (current) {
    items.push({ icon: FaBriefcase, value: `${monthsSince(current.startDate)} Months`, label: "QA Experience" });
    items.push({ icon: FaCheckCircle, value: current.role, label: `Current · ${current.company}` });
  }
  if (has("Manual Testing", "Automation Testing")) {
    items.push({ icon: FaCogs, value: "Manual + Automation", label: "Testing" });
  }
  if (has("Web Application Testing", "Mobile Application Testing", "API Testing")) {
    items.push({ icon: FaLaptopCode, value: "Web · Mobile · API", label: "Testing Coverage" });
  }
  if (edu && degreeShort) {
    items.push({ icon: FaGraduationCap, value: degreeShort, label: edu.institution });
  }

  if (items.length === 0) return null;

  return (
    <section aria-label="Quick highlights" className="w-full max-w-5xl px-6 pb-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {items.map((item, i) => {
          const Icon = item.icon;
          const orphan = i === items.length - 1 && items.length % 2 === 1;
          return (
            <Reveal key={item.label} delay={i * 70} className={`h-full ${orphan ? "col-span-2 lg:col-span-1" : ""}`}>
              <div className="flex h-full flex-col gap-2 rounded-xl border border-border bg-card p-4 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5">
                <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                <p className="text-base font-semibold leading-tight text-foreground">{item.value}</p>
                <p className="text-xs text-muted">{item.label}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
