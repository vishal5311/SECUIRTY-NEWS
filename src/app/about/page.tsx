import type { Metadata } from "next";
import Link from "next/link";
import { Database, ExternalLink, FileCheck2, Globe2, Shield } from "lucide-react";
import { EDITORIAL_CATEGORIES } from "@/lib/data/categories";

export const metadata: Metadata = {
  title: "About",
  description:
    "Editorial mission, intelligence desks, source attribution standards, and technical architecture of India Security Intelligence.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <header className="mb-8 border-b-2 border-stone-800 pb-6">
        <span className="font-typewriter text-xs uppercase tracking-widest text-stone-600">
          PUBLICATION CHARTER
        </span>
        <h1 className="mt-1 font-headline text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          About India Security Intelligence
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-stone-700 text-justify-newspaper sm:text-base">
          India Security Intelligence is an independent cybersecurity journalism
          and threat intelligence broadsheet built for CISOs, security
          engineers, financial risk teams, and technology leaders.
        </p>
      </header>

      <div className="space-y-10">
        {/* Core Principles */}
        <section className="grid gap-5 md:grid-cols-3">
          <div className="border border-stone-800 bg-paper p-5">
            <Shield className="h-5 w-5 text-stone-900" />
            <h2 className="mt-3 font-headline text-lg font-bold text-stone-900">
              Signal Over Noise
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-stone-700 text-justify-newspaper">
              We prioritize actionable advisories, verified vulnerability
              disclosures, and strategic cyber intelligence over sensationalism.
            </p>
          </div>

          <div className="border border-stone-800 bg-paper p-5">
            <FileCheck2 className="h-5 w-5 text-stone-900" />
            <h2 className="mt-3 font-headline text-lg font-bold text-stone-900">
              Strict Attribution
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-stone-700 text-justify-newspaper">
              Every dispatch preserves the original publisher attribution,
              publication timestamp, and direct link to the primary source.
            </p>
          </div>

          <div className="border border-stone-800 bg-paper p-5">
            <Globe2 className="h-5 w-5 text-stone-900" />
            <h2 className="mt-3 font-headline text-lg font-bold text-stone-900">
              India &amp; Global Context
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-stone-700 text-justify-newspaper">
              Coverage spans Indian critical infrastructure, BFSI &amp; UPI
              security, CERT-In advisories, and global threat research impacting
              regional enterprises.
            </p>
          </div>
        </section>

        {/* Desks */}
        <section className="border border-stone-800 bg-stone-200/30 p-6 sm:p-8">
          <h2 className="font-headline text-2xl font-bold text-stone-900">
            Editorial Intelligence Desks
          </h2>
          <p className="mt-1 text-xs italic text-stone-600">
            Articles are classified across five dedicated coverage desks:
          </p>

          <div className="mt-5 divide-y divide-stone-300">
            {EDITORIAL_CATEGORIES.map((desk) => (
              <div
                key={desk.slug}
                className="flex flex-col justify-between gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
              >
                <div>
                  <Link
                    href={`/category/${desk.slug}`}
                    className="font-headline text-lg font-semibold text-stone-900 hover:underline"
                  >
                    {desk.name}
                  </Link>
                  <p className="mt-1 text-xs text-stone-700">
                    {desk.description}
                  </p>
                </div>
                <Link
                  href={`/category/${desk.slug}`}
                  className="shrink-0 font-masthead text-xs font-bold uppercase tracking-wider text-stone-900 underline"
                >
                  Open Desk →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Data & Architecture */}
        <section className="border-2 border-stone-900 bg-paper p-6 sm:p-8">
          <div className="flex items-center gap-2 text-stone-900">
            <Database className="h-5 w-5" />
            <h2 className="font-masthead text-xs font-bold uppercase tracking-widest">
              Intelligence Feed &amp; Video Architecture
            </h2>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-stone-700 text-justify-newspaper sm:text-sm">
            India Security Intelligence connects directly to your Supabase
            PostgreSQL backend (<code className="font-typewriter">articles</code>
            , <code className="font-typewriter">categories</code>,{" "}
            <code className="font-typewriter">sources</code>, and{" "}
            <code className="font-typewriter">ingestion_logs</code>) with strict
            deduplication and Remotion video briefing generation.
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-xs">
            <Link
              href="/latest"
              className="inline-flex items-center gap-1.5 font-masthead font-bold uppercase underline text-stone-900"
            >
              View Latest Wire
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/videos"
              className="inline-flex items-center gap-1.5 font-masthead font-bold uppercase underline text-stone-700 hover:text-stone-950"
            >
              Open Video Newsroom
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
