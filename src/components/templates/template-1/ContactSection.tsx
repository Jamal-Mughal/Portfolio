import type { PortfolioData } from "@/types/portfolio";

export default function ContactSection({ profile }: { profile: PortfolioData["profile"] }) {
  return (
    <section id="contact" className="w-full max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
        Contact
      </h2>
      <p className="mt-4 text-base text-muted">
        Feel free to reach out for opportunities or collaboration.
      </p>
      <div className="mt-6 flex flex-wrap gap-4">
        {profile?.email ? (
          <a href={`mailto:${profile.email}`} className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground hover:opacity-90">
            {profile.email}
          </a>
        ) : null}
        {profile?.linkedinUrl ? (
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-5 py-2.5 text-sm text-foreground hover:border-accent hover:text-accent">
            LinkedIn
          </a>
        ) : null}
        {profile?.githubUrl ? (
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-5 py-2.5 text-sm text-foreground hover:border-accent hover:text-accent">
            GitHub
          </a>
        ) : null}
      </div>
    </section>
  );
}
