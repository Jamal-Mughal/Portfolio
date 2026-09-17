import Link from "next/link";
import type { PortfolioData } from "@/types/portfolio";

export default function Hero({ profile }: { profile: PortfolioData["profile"] }) {
  return (
    <section className="flex w-full max-w-3xl flex-col items-center px-6 py-24 text-center">
      <span className="animate-fade-in-up rounded-full border border-accent/30 bg-accent/10 px-4 py-1 text-xs font-medium tracking-wide text-accent">
        Available for opportunities
      </span>

      <h1 className="animate-fade-in-up mt-6 text-4xl font-semibold tracking-tight text-foreground [animation-delay:100ms] sm:text-5xl">
        {profile?.name ?? "Jamal Mughal"}
      </h1>

      <p className="animate-fade-in-up mt-3 text-lg text-accent [animation-delay:200ms]">
        {profile?.title ?? "QA & Software Testing Professional"}
      </p>

      <p className="animate-fade-in-up mt-5 max-w-xl text-base text-muted [animation-delay:300ms]">
        {profile?.bio}
      </p>

      <div className="animate-fade-in-up mt-8 flex flex-wrap justify-center gap-4 [animation-delay:400ms]">
        <Link
          href="/projects"
          className="rounded-md bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5 hover:opacity-90"
        >
          View Projects
        </Link>
        <Link
          href="/contact"
          className="rounded-md border border-border px-6 py-2.5 text-sm text-foreground transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
        >
          Get In Touch
        </Link>
      </div>

      <div className="animate-fade-in-up mt-6 flex gap-4 [animation-delay:500ms]">
        {profile?.linkedinUrl ? (<a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-accent">LinkedIn</a>) : null}
        {profile?.githubUrl ? (<a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-accent">GitHub</a>) : null}
      </div>
    </section>
  );
}
