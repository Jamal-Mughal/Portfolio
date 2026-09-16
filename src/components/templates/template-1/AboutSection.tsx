import type { PortfolioData } from "@/types/portfolio";

export default function AboutSection({ profile }: { profile: PortfolioData["profile"] }) {
  return (
    <section id="about" className="w-full max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">About</h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        {profile?.bio}
      </p>
      {profile?.email ? (
        <p className="mt-4 text-sm text-foreground">
          Contact: <span className="text-accent">{profile.email}</span>
        </p>
      ) : null}
    </section>
  );
}
