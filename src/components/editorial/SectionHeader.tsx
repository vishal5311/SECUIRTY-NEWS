import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  kicker: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
}

export function SectionHeader({
  kicker,
  title,
  description,
  href,
  linkLabel = "Open Desk",
}: SectionHeaderProps) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-2 border-t-2 border-b border-stone-800 py-3 sm:flex-row sm:items-end">
      <div>
        <span className="font-typewriter text-[11px] uppercase tracking-widest text-stone-600">
          {kicker}
        </span>
        <h2 className="mt-0.5 font-headline text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-1 max-w-2xl text-xs italic text-stone-600">
            {description}
          </p>
        )}
      </div>

      {href && (
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-1.5 font-masthead text-xs font-bold uppercase tracking-wider text-stone-900 underline decoration-stone-400 underline-offset-4 hover:decoration-stone-900"
        >
          {linkLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}
