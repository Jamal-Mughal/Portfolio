import type { ReactNode } from "react";
import type { PortfolioData } from "@/types/portfolio";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PageShell({
  profile,
  children,
}: {
  profile: PortfolioData["profile"];
  children: ReactNode;
}) {
  return (
    <>
      <Navbar profile={profile} />
      <main className="flex flex-1 flex-col items-center bg-background">
        {children}
      </main>
      <Footer profile={profile} />
    </>
  );
}
