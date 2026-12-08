import Link from "next/link";
import { FaArrowRight, FaAward, FaGraduationCap } from "react-icons/fa";
import type { PortfolioData } from "@/types/portfolio";
import Reveal from "../Reveal";

const card = "h-full rounded-xl border border-border bg-card p-6 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5";
const linkCls = "group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline";

export default function EduCertPreview({
  education,
  certifications,
}: {
  education: PortfolioData["education"];
  certifications: PortfolioData["certifications"];
}) {
  const edu = education.slice(0, 1);
  const certs = certifications.slice(0, 3);
  if (edu.length === 0 && certs.length === 0) return null;

  return (
    <section className="w-full max-w-5xl px-6 py-14">
      <div className="grid gap-5 md:grid-cols-2">
        {edu.length > 0 ? (
          <Reveal className="h-full">
            <div className={card}>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent"><FaGraduationCap className="h-4 w-4" aria-hidden="true" /></span>
                <h2 className="text-lg font-semibold text-foreground">Education</h2>
              </div>
              {edu.map((e) => (
                <div key={e.id} className="mt-4">
                  <p className="text-base font-medium text-foreground">{e.degree}</p>
                  <p className="mt-1 text-sm text-muted">{e.institution} · {e.startYear}–{e.endYear ?? "Present"}</p>
                </div>
              ))}
              <Link href="/education" className={linkCls}>View Education <FaArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" /></Link>
            </div>
          </Reveal>
        ) : null}

        {certs.length > 0 ? (
          <Reveal delay={80} className="h-full">
            <div className={card}>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent"><FaAward className="h-4 w-4" aria-hidden="true" /></span>
                <h2 className="text-lg font-semibold text-foreground">Certifications</h2>
              </div>
              <ul className="mt-4 space-y-3">
                {certs.map((c) => (
                  <li key={c.id}>
                    <p className="text-base font-medium text-foreground">{c.name}</p>
                    <p className="mt-0.5 text-sm text-muted">{c.issuer} · {c.year}</p>
                  </li>
                ))}
              </ul>
              <Link href="/certifications" className={linkCls}>View Certifications <FaArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" /></Link>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
