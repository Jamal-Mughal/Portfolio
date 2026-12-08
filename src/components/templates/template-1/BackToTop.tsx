"use client";

export default function BackToTop() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface-elevated text-foreground shadow-lg transition-all hover:-translate-y-1 hover:border-accent hover:text-accent"
    >
      ↑
    </button>
  );
}
