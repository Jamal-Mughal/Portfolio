import type { PortfolioData } from "@/types/portfolio";
import Reveal from "../Reveal";

export default function CertificationsPreview({
  certifications,
}: {
  certifications: PortfolioData["certifications"];
}) {
  if (!certifications || certifications.length === 0) return null;

  return (
    <section className="w-full max-w-4xl px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">Credentials</p>
      <h2 className="mt-1 text-2xl font-semibold text-foreground sm:text-3xl">Certifications</h2>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {certifications.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 80}>
            <div className="relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5">
              <div
                className={`absolute left-[-42px] top-[16px] flex w-36 -rotate-45 items-center justify-center py-1 text-center text-[10px] font-semibold uppercase tracking-wide shadow-md ${
                  cert.status === "CERTIFIED" ? "bg-accent text-accent-foreground" : "bg-amber-400 text-black"
                }`}
              >
                {cert.status === "CERTIFIED" ? "Certified" : "In Progress"}
              </div>
              <h3 className="mt-10 text-base font-semibold text-foreground">{cert.name}</h3>
              <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
              {cert.description ? (
                <p className="mt-2 text-xs text-muted">{cert.description}</p>
              ) : null}
              {cert.year ? <p className="mt-2 text-xs text-muted">{cert.year}</p> : null}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
