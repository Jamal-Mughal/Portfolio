import Link from "next/link";
import type { PortfolioData } from "@/types/portfolio";

export default function Footer({ profile }: { profile: PortfolioData["profile"] }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 w-full border-t border-border bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          &copy; {year} {profile?.name ?? "Jamal Mughal"}. All rights reserved.
        </p>
        <div className="flex flex-wrap gap-5 text-sm text-muted">
          <Link href="/" className="hover:text-accent">Home</Link>
          <Link href="/projects" className="hover:text-accent">Projects</Link>
          <Link href="/contact" className="hover:text-accent">Contact</Link>
          {profile?.linkedinUrl ? (<a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">LinkedIn</a>) : null}
          {profile?.githubUrl ? (<a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">GitHub</a>) : null}
        </div>
      </div>
    </footer>
  );
}
