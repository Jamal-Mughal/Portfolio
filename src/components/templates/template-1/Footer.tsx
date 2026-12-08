import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import type { PortfolioData } from "@/types/portfolio";
import { footerLinks } from "./navLinks";
import { WHATSAPP_NUMBER } from "@/lib/config/contact";

const iconBtn = "flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent";

export default function Footer({
  profile,
  skillCategories,
}: {
  profile: PortfolioData["profile"];
  skillCategories?: PortfolioData["skillCategories"];
}) {
  const roles = (profile?.title ?? "").split("|").map((r) => r.trim()).filter(Boolean);
  const topCategories = (skillCategories ?? [])
    .slice()
    .sort((a, b) => b.skills.length - a.skills.length)
    .slice(0, 4);
  const maxCount = Math.max(1, ...topCategories.map((c) => c.skills.length));

  return (
    <footer className="mt-20 w-full border-t border-border bg-surface/60">
      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-lg font-semibold text-foreground">{profile?.name}</p>

            {roles.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {roles.map((role) => (
                  <span key={role} className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">{role}</span>
                ))}
              </div>
            ) : null}

            {profile?.email ? (
              <a href={`mailto:${profile.email}`} className="mt-3 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
                <FaEnvelope className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.email}
              </a>
            ) : null}

            {topCategories.length > 0 ? (
              <div className="mt-5">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">Skills at a glance</p>
                <div className="mt-2 flex max-w-[200px] items-end gap-2">
                  {topCategories.map((cat) => (
                    <div key={cat.id} className="flex flex-1 flex-col items-center gap-1.5">
                      <div className="flex h-12 w-full items-end overflow-hidden rounded bg-border/40">
                        <div className="w-full rounded bg-accent/70" style={{ height: `${(cat.skills.length / maxCount) * 100}%` }} />
                      </div>
                      <span className="text-center text-[9px] leading-tight text-muted">{cat.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">Quick Links</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {footerLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.href}>
                    <Link href={link.href} className="flex items-center gap-2 text-muted transition-colors hover:text-accent">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-5 text-center shadow-sm shadow-black/10">
            <p className="text-sm font-semibold text-foreground">Let's work together</p>
            <Link href="/contact" className="w-full rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5 hover:opacity-90">
              Get in Touch
            </Link>
            <div className="flex gap-3">
              {profile?.githubUrl ? <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub" className={iconBtn}><FaGithub className="h-4 w-4" /></a> : null}
              {profile?.linkedinUrl ? <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn" className={iconBtn}><FaLinkedinIn className="h-4 w-4" /></a> : null}
              {profile?.email ? <a href={`mailto:${profile.email}`} aria-label="Send an email" title="Email" className={iconBtn}><FaEnvelope className="h-4 w-4" /></a> : null}
              {WHATSAPP_NUMBER ? <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp" className={iconBtn}><FaWhatsapp className="h-4 w-4" /></a> : null}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted">
          &copy; {new Date().getFullYear()} {profile?.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
