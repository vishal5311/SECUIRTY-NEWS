import Link from "next/link";
import { EDITORIAL_CATEGORIES } from "@/lib/data/categories";

export function SiteFooter() {
  return (
    <footer className="mx-4 mt-4 mb-6 border-t-4 border-double border-stone-900 pt-6 sm:mx-6">
      <div className="grid gap-8 border-b border-stone-300 pb-6 md:grid-cols-12">
        <div className="md:col-span-5 space-y-2">
          <h3 className="font-masthead text-base font-bold uppercase tracking-wider text-stone-900">
            India Security Intelligence
          </h3>
          <p className="text-xs leading-relaxed text-stone-700 text-justify-newspaper">
            Independent cybersecurity journalism and threat intelligence
            dispatch tracking national cyber defense, financial sector
            resilience, blockchain security, CERT-In advisories, and adversary
            research. Powered by live Supabase intelligence feeds.
          </p>
        </div>

        <div className="md:col-span-4 space-y-2">
          <h4 className="font-masthead text-xs font-bold uppercase tracking-widest text-stone-800">
            Intelligence Desks
          </h4>
          <ul className="grid grid-cols-2 gap-1.5 text-xs text-stone-700">
            {EDITORIAL_CATEGORIES.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/category/${category.slug}`}
                  className="underline decoration-stone-400 underline-offset-2 hover:text-stone-950"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2">
          <h4 className="font-masthead text-xs font-bold uppercase tracking-widest text-stone-800">
            Publication
          </h4>
          <ul className="space-y-1.5 text-xs text-stone-700">
            <li>
              <Link
                href="/latest"
                className="underline decoration-stone-400 underline-offset-2 hover:text-stone-950"
              >
                Latest Intelligence Wire
              </Link>
            </li>
            <li>
              <Link
                href="/videos"
                className="underline decoration-stone-400 underline-offset-2 hover:text-stone-950"
              >
                Remotion Video Newsroom
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="underline decoration-stone-400 underline-offset-2 hover:text-stone-950"
              >
                About &amp; Sourcing Charter
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 pt-4 sm:flex-row sm:items-end">
        <div className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
          Published in India • Supabase Live Feed
        </div>
        <div className="text-center">
          <p className="font-headline text-lg italic text-stone-900">
            &ldquo;Truth &amp; Verification Above All&rdquo;
          </p>
        </div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
          Page 1
        </div>
      </div>
    </footer>
  );
}
