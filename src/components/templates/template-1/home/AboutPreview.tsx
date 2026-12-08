import type { PortfolioData } from "@/types/portfolio";
import SectionHeader from "./SectionHeader";
import SocialIcons from "../SocialIcons";
import Reveal from "../Reveal";

export default function AboutPreview({ profile }: { profile: PortfolioData["profile"] }) {
  if (!profile?.bio) return null;

  return (
    <section className="w-full max-w-5xl px-6 py-14">
      <SectionHeader kicker="About Me" title={profile.name ?? "About"} />
      <Reveal className="mt-6">
        <div className="group rounded-xl border border-border bg-card p-6 shadow-sm shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 sm:p-8">
          {profile.title ? (
            <p className="text-sm font-medium uppercase tracking-wide text-accent">{profile.title}</p>
          ) : null}
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{profile.bio}</p>
          <div className="mt-6 border-t border-border pt-5">
            <SocialIcons profile={profile} className="justify-start" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
