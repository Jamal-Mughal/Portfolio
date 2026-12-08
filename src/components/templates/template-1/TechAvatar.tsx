export default function TechAvatar() {
  return (
    <svg
      viewBox="0 0 240 240"
      className="h-full w-full"
      role="img"
      aria-label="Illustration of a developer working on a laptop"
    >
      <defs>
        <linearGradient id="glowGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent-secondary)" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <circle cx="120" cy="120" r="112" fill="var(--surface-elevated)" stroke="url(#glowGrad)" strokeWidth="2" opacity="0.5" />
      {/* Desk */}
      <rect x="55" y="168" width="130" height="6" rx="3" fill="url(#glowGrad)" opacity="0.6" />
      {/* Person silhouette, back view, seated */}
      <path
        d="M120 78c-13 0-23 10-23 23 0 9 5 17 12 21-16 6-27 21-27 39v7h76v-7c0-18-11-33-27-39 7-4 12-12 12-21 0-13-10-23-23-23z"
        fill="url(#glowGrad)"
      />
      {/* Laptop base */}
      <rect x="82" y="150" width="76" height="8" rx="2" fill="var(--card)" stroke="var(--border)" />
      {/* Laptop screen */}
      <rect x="92" y="118" width="56" height="34" rx="3" fill="var(--card)" stroke="url(#glowGrad)" strokeWidth="1.5" />
      <rect x="97" y="123" width="46" height="24" rx="1" fill="var(--background)" />
      <rect x="101" y="128" width="20" height="2.5" rx="1" fill="var(--accent)" opacity="0.8" />
      <rect x="101" y="134" width="30" height="2.5" rx="1" fill="var(--accent-secondary)" opacity="0.6" />
      <rect x="101" y="140" width="14" height="2.5" rx="1" fill="var(--accent)" opacity="0.6" />
    </svg>
  );
}
