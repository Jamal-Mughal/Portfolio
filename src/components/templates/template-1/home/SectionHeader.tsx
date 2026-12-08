import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function SectionHeader({
  title,
  kicker,
  href,
  linkLabel,
}: {
  title: string;
  kicker?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        {kicker ? (
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">{kicker}</p>
        ) : null}
        <h2 className="mt-1 text-2xl font-semibold text-foreground sm:text-3xl">{title}</h2>
      </div>
      {href && linkLabel ? (
        <Link href={href} className="group flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent hover:underline">
          {linkLabel}
          <FaArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
