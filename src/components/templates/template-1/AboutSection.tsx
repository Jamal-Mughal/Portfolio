import type { PortfolioData } from "@/types/portfolio";
import SocialIcons from "./SocialIcons";

export default function AboutSection({ profile }: { profile: PortfolioData["profile"] }) {
  return (
    <section id="about" className="w-full max-w-4xl px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">About Me</p>
      <h2 className="mt-1 text-2xl font-semibold text-foreground sm:text-3xl">
        {profile?.name ?? "About"}
      </h2>

      <div className="group mt-6 rounded-xl border border-border bg-card p-6 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 sm:p-8">
        {profile?.title ? (
          <p className="text-sm font-medium uppercase tracking-wide text-accent">
            {profile.title}
          </p>
        ) : null}

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {profile?.bio}
        </p>

        <div className="mt-6 border-t border-border pt-5">
          <SocialIcons profile={profile} className="justify-start" />
        </div>
      </div>
    </section>
  );
}
