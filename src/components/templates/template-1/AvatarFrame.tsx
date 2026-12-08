export default function AvatarFrame({
  children,
  sizeClass,
}: {
  children: React.ReactNode;
  sizeClass: string;
}) {
  return (
    <div className={`group relative ${sizeClass}`}>
      <div
        className="absolute inset-0 scale-110 rounded-2xl bg-accent/20 blur-2xl animate-pulse-slow motion-reduce:animate-none"
        aria-hidden="true"
      />
      <div className="relative h-full w-full overflow-hidden rounded-2xl border-2 border-accent/30 shadow-2xl shadow-accent/10 transition-colors duration-300 group-hover:border-accent/70">
        {children}
        <div className="avatar-shine-bar" aria-hidden="true" />
      </div>
    </div>
  );
}
