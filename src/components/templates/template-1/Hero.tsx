import Link from "next/link";
import { FaPaperPlane, FaDownload } from "react-icons/fa";
import type { PortfolioData } from "@/types/portfolio";
import TechAvatar from "./TechAvatar";
import RoleRotator from "./RoleRotator";
import SocialIcons from "./SocialIcons";
import AvatarFrame from "./AvatarFrame";

export default function Hero({ profile }: { profile: PortfolioData["profile"] }) {
  const hasPhoto = Boolean(profile?.profileImageUrl);

  return (
    <section className="relative flex w-full max-w-5xl flex-col items-center gap-10 px-6 py-24 md:flex-row md:items-center md:justify-between md:gap-16">
      <div className="flex flex-col items-center text-center md:items-start md:text-left">
        <span className="animate-fade-in-up rounded-full border border-accent/30 bg-accent/10 px-4 py-1 text-xs font-medium tracking-wide text-accent">
          Available for opportunities
        </span>

        <h1 className="animate-fade-in-up mt-6 text-4xl font-semibold tracking-tight text-foreground [animation-delay:100ms] sm:text-5xl">
          <span className="text-gradient-accent">{profile?.name ?? "Jamal Mughal"}</span>
        </h1>

        <p className="animate-fade-in-up mt-3 text-lg text-accent [animation-delay:200ms]">
          <RoleRotator />
        </p>

        <p className="animate-fade-in-up mt-5 max-w-xl text-base text-muted [animation-delay:300ms]">
          {profile?.bio}
        </p>

        <div className="animate-fade-in-up mt-8 flex flex-wrap justify-center gap-4 [animation-delay:400ms] md:justify-start">
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5 hover:opacity-90">
            <FaPaperPlane className="h-3.5 w-3.5" aria-hidden="true" />
            Get in Touch
          </Link>
          <a href="/documents/Jamal-Mughal-CV.pdf" download className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-2.5 text-sm text-foreground transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent">
            <FaDownload className="h-3.5 w-3.5" aria-hidden="true" />
            Download CV
          </a>
        </div>

        <SocialIcons profile={profile} className="animate-fade-in-up mt-6 justify-center [animation-delay:500ms] md:justify-start" />
      </div>

      <div className="animate-fade-in-up shrink-0 [animation-delay:150ms]">
        <AvatarFrame sizeClass="h-64 w-64 sm:h-72 sm:w-72 md:h-80 md:w-80">
          {hasPhoto ? (
            <img
              src={profile?.profileImageUrl ?? ""}
              alt={profile?.name ?? "Profile photo"}
              className="h-full w-full object-cover object-top object-center"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-surface-elevated p-6">
              <TechAvatar />
            </div>
          )}
        </AvatarFrame>
      </div>
    </section>
  );
}

