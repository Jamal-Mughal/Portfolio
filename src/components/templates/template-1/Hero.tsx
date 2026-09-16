import type { PortfolioData } from "@/types/portfolio";

export default function Hero({ profile }: { profile: PortfolioData["profile"] }) {
  return (
    <section className="flex w-full max-w-3xl flex-col items-center px-6 py-20 text-center">
      <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        {profile?.name ?? "Jamal Mughal"}
      </h1>
      <p className="mt-3 text-lg text-accent">
        {profile?.title ?? "QA & Software Testing Professional"}
      </p>
      <p className="mt-5 max-w-xl text-base text-muted">
        {profile?.bio}
      </p>
      <div className="mt-8 flex gap-4">
        {profile?.linkedinUrl ? (
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent">
            LinkedIn
          </a>
        ) : null}
        {profile?.githubUrl ? (
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent">
            GitHub
          </a>
        ) : null}
      </div>
    </section>
  );
}
