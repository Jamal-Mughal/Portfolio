import Link from "next/link";
import type { PortfolioData } from "@/types/portfolio";

export default function Navbar({ profile }: { profile: PortfolioData["profile"] }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-semibold tracking-wide text-foreground hover:text-accent">
          {profile?.name ?? "Portfolio"}
        </Link>
        <nav className="flex flex-wrap gap-5 text-sm text-muted">
          <Link href="/about" className="hover:text-accent">About</Link>
          <Link href="/skills" className="hover:text-accent">Skills</Link>
          <Link href="/experience" className="hover:text-accent">Experience</Link>
          <Link href="/projects" className="hover:text-accent">Projects</Link>
          <Link href="/education" className="hover:text-accent">Education</Link>
          <Link href="/certifications" className="hover:text-accent">Certifications</Link>
          <Link href="/contact" className="hover:text-accent">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
