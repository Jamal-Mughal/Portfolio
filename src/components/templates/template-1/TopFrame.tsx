export default function TopFrame() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px] overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full opacity-[0.08]">
        <line x1="5" y1="10" x2="30" y2="25" stroke="var(--accent)" strokeWidth="0.15" />
        <line x1="30" y1="25" x2="20" y2="45" stroke="var(--accent)" strokeWidth="0.15" />
        <line x1="70" y1="8" x2="90" y2="30" stroke="var(--accent-secondary)" strokeWidth="0.15" />
        <line x1="90" y1="30" x2="75" y2="50" stroke="var(--accent-secondary)" strokeWidth="0.15" />
        <line x1="45" y1="5" x2="55" y2="35" stroke="var(--accent)" strokeWidth="0.15" />
        <circle cx="5" cy="10" r="0.6" fill="var(--accent)" />
        <circle cx="30" cy="25" r="0.6" fill="var(--accent)" />
        <circle cx="20" cy="45" r="0.6" fill="var(--accent)" />
        <circle cx="70" cy="8" r="0.6" fill="var(--accent-secondary)" />
        <circle cx="90" cy="30" r="0.6" fill="var(--accent-secondary)" />
        <circle cx="75" cy="50" r="0.6" fill="var(--accent-secondary)" />
        <circle cx="45" cy="5" r="0.6" fill="var(--accent)" />
        <circle cx="55" cy="35" r="0.6" fill="var(--accent)" />
      </svg>
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, var(--background) 100%)",
        }}
      />
    </div>
  );
}
