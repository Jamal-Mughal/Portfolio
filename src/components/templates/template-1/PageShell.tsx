import Navbar from "./Navbar";
import Footer from "./Footer";
import TechGlyphs from "./TechGlyphs";
import NetworkBackground from "./NetworkBackground";
import TopFrame from "./TopFrame";
import BackButton from "./BackButton";
import BackToTop from "./BackToTop";
import type { PortfolioData } from "@/types/portfolio";

export default function PageShell({
  profile,
  skillCategories,
  children,
}: {
  profile: PortfolioData["profile"];
  skillCategories?: PortfolioData["skillCategories"];
  children: React.ReactNode;
}) {
  return (
    <>
      <TechGlyphs />
      <NetworkBackground />
      <TopFrame />
      <Navbar profile={profile} />
      <BackButton />
      <main className="flex min-h-screen flex-col items-center">{children}</main>
      <Footer profile={profile} skillCategories={skillCategories} />
      <BackToTop />
    </>
  );
}
