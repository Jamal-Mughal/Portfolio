"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { PortfolioData } from "@/types/portfolio";
import { navbarLinks, contactLink } from "./navLinks";

export default function Navbar({ profile }: { profile: PortfolioData["profile"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const allLinks = [...navbarLinks, contactLink];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-semibold tracking-wide text-foreground hover:text-accent">
          {profile?.name ?? "Portfolio"}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 text-sm text-muted md:flex">
          {navbarLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link key={link.href} href={link.href} aria-current={isActive ? "page" : undefined} className={`relative flex items-center gap-1.5 transition-colors hover:text-accent ${isActive ? "text-accent" : ""}`}>
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {link.label}
                {isActive ? <span className="absolute -bottom-[17px] left-0 h-[2px] w-full bg-accent" /> : null}
              </Link>
            );
          })}
          <Link href={contactLink.href} className="flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5 hover:opacity-90">
            <contactLink.icon className="h-3 w-3" aria-hidden="true" />
            {contactLink.label}
          </Link>
        </nav>

        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="flex flex-col gap-1.5 md:hidden">
          <span className={`h-0.5 w-6 bg-foreground transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-foreground transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-foreground transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open ? (
        <nav aria-label="Mobile" className="flex flex-col gap-1 border-t border-border bg-background px-6 py-4 md:hidden">
          {allLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-surface hover:text-accent ${isActive ? "bg-surface text-accent" : "text-muted"}`}>
                <Icon className="h-4 w-4" aria-hidden="true" />
                {link.label}
              </Link>
            );
          })}
        </nav>
      ) : null}
    </header>
  );
}
