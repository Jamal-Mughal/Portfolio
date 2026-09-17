import Link from "next/link";
import type { PortfolioData } from "@/types/portfolio";

export default function AboutPreview({ profile }: { profile: PortfolioData["profile"] }) {
  if (!profile?.bio) return null;

  const excerpt = profile.bio.length > 180 ? profile.bio.slice(0, 180).trim() + "…" : profile.bio;

  return (
    <section className="w-full max-w-4xl px-6 py-14">
      <h2 className="text-xl font-semibold text-foreground sm:text-2xl">About</h2>
      <p className="mt-4 text-base text-muted">{excerpt}</p>
      <Link href="/about" className="mt-4 inline-block text-sm font-medium text-accent hover:opacity-80">
        View About →
      </Link>
    </section>
  );
}
