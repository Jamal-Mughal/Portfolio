import Link from "next/link";
import { FaDownload, FaEnvelope } from "react-icons/fa";
import Reveal from "../Reveal";

export default function CtaSection() {
  return (
    <section className="w-full max-w-5xl px-6 py-14">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-card p-8 text-center shadow-lg shadow-accent/5 sm:p-12">
          <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-accent/10 via-transparent to-accent-secondary/10" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Let&apos;s Build Reliable Software</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">Quality assurance, testing and modern technology, all aimed at shipping software people can trust.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="flex items-center gap-2 rounded-md bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5 hover:opacity-90"><FaEnvelope className="h-3.5 w-3.5" aria-hidden="true" />Get in Touch</Link>
              <a href="/documents/Jamal-Mughal-CV.pdf" download className="flex items-center gap-2 rounded-md border border-border px-6 py-2.5 text-sm text-foreground transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"><FaDownload className="h-3.5 w-3.5" aria-hidden="true" />Download CV</a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
