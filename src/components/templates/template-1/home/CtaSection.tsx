import Link from "next/link";

export default function CtaSection() {
  return (
    <section className="w-full max-w-4xl px-6 py-16 text-center">
      <h2 className="text-xl font-semibold text-foreground sm:text-2xl">Let's Connect</h2>
      <p className="mt-3 text-base text-muted">
        Have an opportunity or project in mind? I'd love to hear from you.
      </p>
      <Link
        href="/contact"
        className="mt-6 inline-block rounded-md bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground hover:opacity-90"
      >
        Get In Touch
      </Link>
    </section>
  );
}
