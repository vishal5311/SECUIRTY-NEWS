"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Player } from "@remotion/player";
import { ArrowRight, ExternalLink, ShieldAlert } from "lucide-react";
import type { Article } from "@/lib/supabase/types";
import {
  DailyIntelBriefing,
  getDailyBriefingDuration,
} from "@/remotion/compositions/DailyIntelBriefing";
import { formatEditorialDateTime } from "@/lib/utils/format";

interface FeaturedStoryProps {
  featured: Article;
  secondary: Article[];
  totalLiveCount?: number;
  videoArticles?: Article[];
}

export function FeaturedStory({
  featured,
  secondary,
  totalLiveCount = 0,
  videoArticles = [],
}: FeaturedStoryProps) {
  const leadSidebarBrief = secondary[0];
  const rightRailDispatches = secondary.slice(1, 4);

  const firstChar = featured.description.charAt(0) || "I";
  const restOfDescription = featured.description.slice(1);

  const broadcastArticles = (
    videoArticles.length > 0 ? videoArticles : [featured, ...secondary]
  )
    .slice(0, 5)
    .map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      publishedAt: item.publishedAt,
      sourceName: item.sourceName,
      categoryName: item.categoryName,
      severity: item.severity,
    }));
  const broadcastDuration = getDailyBriefingDuration(broadcastArticles.length);

  return (
    <section
      aria-label="Front page broadsheet dispatch"
      className="border-b-4 border-double border-stone-800"
    >
      <div className="grid grid-cols-1 gap-0 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Sidebar / Column 1 */}
        <aside className="col-span-1 flex flex-col gap-6 border-b border-stone-300 pb-6 lg:col-span-2 lg:border-b-0 lg:pb-0 vertical-separator">
          {/* Posture Box */}
          <div className="border border-stone-800 bg-stone-200/50 p-3">
            <h4 className="mb-2 border-b border-stone-400 pb-1 text-center font-masthead text-xs font-bold uppercase tracking-wider text-stone-900">
              Cyber Posture
            </h4>
            <div className="my-2 flex justify-center text-stone-800">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <p className="text-center text-[11px] leading-tight text-stone-700">
              Active monitoring across {totalLiveCount || "live"} verified
              intelligence dispatches.
            </p>
          </div>

          {/* Left Column Short Story */}
          {leadSidebarBrief && (
            <article>
              <Link
                href={`/category/${leadSidebarBrief.categorySlug}`}
                className="font-typewriter text-[10px] uppercase tracking-wider text-stone-600 hover:underline"
              >
                {leadSidebarBrief.categoryName}
              </Link>
              <h3 className="mt-1 mb-2 font-headline text-lg font-semibold leading-tight tracking-tight text-stone-900">
                <Link
                  href={`/article/${leadSidebarBrief.slug}`}
                  className="hover:underline"
                >
                  {leadSidebarBrief.title}
                </Link>
              </h3>
              <div className="mb-2.5 h-0.5 w-8 bg-stone-800" />
              <p className="text-xs leading-relaxed text-stone-700 text-justify-newspaper">
                <span className="float-left mr-1 font-masthead text-3xl leading-[0.8] text-stone-900">
                  {leadSidebarBrief.description.charAt(0) || "T"}
                </span>
                {leadSidebarBrief.description.slice(1, 220)}
                {leadSidebarBrief.description.length > 220 ? "…" : ""}
              </p>
              <div className="mt-2 font-typewriter text-[10px] text-stone-600">
                — {leadSidebarBrief.sourceName}
              </div>
            </article>
          )}

          {/* Editorial Stamp */}
          <div className="border-t-2 border-b-2 border-stone-800 py-3 text-center">
            <p className="mb-1 font-masthead text-[10px] uppercase tracking-widest text-stone-600">
              Primary Sources
            </p>
            <h4 className="font-headline text-lg font-bold italic text-stone-900">
              CERT-In &amp; RBI
            </h4>
            <p className="mt-1 font-typewriter text-[10px] text-stone-700">
              Zero fabricated news
            </p>
          </div>
        </aside>

        {/* Center Main Feature / Columns 2-8 */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="col-span-1 border-b border-stone-300 py-6 lg:col-span-7 lg:border-b-0 lg:py-0"
        >
          <div className="mb-5 text-center">
            <div className="mb-2 flex items-center justify-center gap-2 font-typewriter text-[11px] uppercase tracking-widest text-stone-600">
              <Link
                href={`/category/${featured.categorySlug}`}
                className="border border-stone-800 px-2 py-0.5 text-stone-900 hover:bg-stone-900 hover:text-[#f4f1ea]"
              >
                {featured.categoryName}
              </Link>
              <span>•</span>
              <span>Lead Dispatch</span>
            </div>

            <h2 className="font-headline text-3xl font-semibold uppercase leading-[1.02] tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
              <Link
                href={`/article/${featured.slug}`}
                className="hover:underline decoration-stone-400 underline-offset-4"
              >
                {featured.title}
              </Link>
            </h2>

            <p className="mt-2 font-headline text-lg italic font-light text-stone-600 sm:text-xl">
              Reported by {featured.sourceName} •{" "}
              {formatEditorialDateTime(featured.publishedAt)}
            </p>
          </div>

          {/* 2-Column Newspaper Body */}
          <div className="gap-8 text-sm leading-relaxed text-stone-800 text-justify-newspaper md:columns-2">
            <p className="mb-4">
              <span className="float-left mr-2 mt-[-6px] font-masthead text-6xl leading-[0.85] text-stone-900">
                {firstChar}
              </span>
              {restOfDescription}
            </p>
            <p className="mb-4">
              Security analysts and enterprise defenders tracking this sector
              are advised to review the primary advisory issued by{" "}
              <strong className="text-stone-950">{featured.sourceName}</strong>{" "}
              and cross-reference indicators with internal telemetry.
            </p>
            <h5 className="my-3 border-t border-b border-stone-300 py-1 text-center font-headline text-sm font-bold uppercase tracking-widest text-stone-900">
              Dispatch Verification
            </h5>
            <p>
              Estimated reading time: {featured.readTimeMinutes} minutes. Full
              source attribution and direct external reference are preserved
              below for incident response teams.
            </p>
          </div>

          {/* Action Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-300 pt-4">
            <span className="font-typewriter text-xs text-stone-600">
              Source: {featured.sourceName}
            </span>

            <div className="flex flex-wrap items-center gap-2.5">
              {featured.originalUrl && featured.originalUrl !== "#" && (
                <a
                  href={featured.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-stone-800 bg-paper px-3 py-1.5 font-masthead text-[11px] font-bold uppercase tracking-wider text-stone-900 transition-colors hover:bg-stone-200"
                >
                  Original Report
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <Link
                href={`/article/${featured.slug}`}
                className="inline-flex items-center gap-1.5 border border-stone-900 bg-stone-900 px-4 py-1.5 font-masthead text-[11px] font-bold uppercase tracking-wider text-[#f4f1ea] transition-colors hover:bg-stone-800"
              >
                Read Briefing
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <span className="font-typewriter text-xs tracking-[0.5em] text-stone-500">
              • • •
            </span>
          </div>

          {/* Daily News Live Feed Video in Center Column */}
          {broadcastArticles.length > 0 && (
            <figure className="mt-6">
              <div className="mb-2 flex items-center justify-between border-b border-stone-300 pb-1">
                <span className="font-masthead text-[11px] font-bold uppercase tracking-wider text-stone-900">
                  Daily Live Feed Broadcast
                </span>
                <Link
                  href="/videos"
                  className="font-typewriter text-[10px] text-stone-600 underline hover:text-stone-950"
                >
                  Open Full Studio →
                </Link>
              </div>
              <div className="aspect-video w-full overflow-hidden border border-stone-800 bg-stone-900 shadow-sm">
                <Player
                  key={`center-daily-${broadcastArticles[0].id}`}
                  component={DailyIntelBriefing}
                  inputProps={{
                    articles: broadcastArticles,
                    editionTitle: "Daily Cybersecurity Intelligence Briefing",
                    generatedAt: broadcastArticles[0].publishedAt,
                  }}
                  durationInFrames={broadcastDuration}
                  compositionWidth={1920}
                  compositionHeight={1080}
                  fps={30}
                  controls
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
              <figcaption className="mt-2 text-center font-serif text-xs italic text-stone-600">
                Fig 1. Live Remotion intelligence broadcast compiled from{" "}
                {broadcastArticles.length} deduplicated dispatches.
              </figcaption>
            </figure>
          )}
        </motion.section>

        {/* Right Sidebar / Column 3 */}
        <aside className="col-span-1 flex flex-col gap-6 pt-6 lg:col-span-3 lg:border-l lg:border-stone-300 lg:pl-8 lg:pt-0">
          {/* Live Desk Watch Box */}
          <div className="relative border-2 border-stone-900 p-4">
            <div className="absolute -top-3 left-4 bg-paper px-2 font-masthead text-xs font-bold uppercase tracking-wider text-stone-900">
              Desk Watch
            </div>
            <ul className="mt-2 space-y-2 font-typewriter text-xs text-stone-800">
              <li className="flex justify-between border-b border-stone-300 pb-1">
                <span>CERT-IN / GOV</span>
                <span className="font-bold">LIVE</span>
              </li>
              <li className="flex justify-between border-b border-stone-300 pb-1">
                <span>BFSI / RBI</span>
                <span className="font-bold">LIVE</span>
              </li>
              <li className="flex justify-between border-b border-stone-300 pb-1">
                <span>THREAT INTEL</span>
                <span className="font-bold">LIVE</span>
              </li>
              <li className="flex justify-between">
                <span>DEDUP STATUS</span>
                <span className="font-bold">100%</span>
              </li>
            </ul>
          </div>

          {/* Priority Dispatches */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-1.5">
              <h3 className="font-masthead text-xs font-bold uppercase tracking-wider text-stone-900">
                Priority Dispatches
              </h3>
              <Link
                href="/latest"
                className="font-typewriter text-[10px] text-stone-600 hover:underline"
              >
                All →
              </Link>
            </div>

            <div className="divide-y divide-stone-300">
              {rightRailDispatches.map((item) => (
                <article key={item.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between font-typewriter text-[10px] uppercase text-stone-600">
                    <span>{item.categoryName}</span>
                    <span>{item.sourceName}</span>
                  </div>
                  <h4 className="mt-1 font-headline text-base font-semibold leading-snug text-stone-900">
                    <Link
                      href={`/article/${item.slug}`}
                      className="hover:underline"
                    >
                      {item.title}
                    </Link>
                  </h4>
                </article>
              ))}
            </div>
          </div>

          {/* Editorial Note Box */}
          <div className="border border-stone-400 bg-stone-200/35 p-4">
            <h4 className="mb-2 text-center font-masthead text-xs font-bold uppercase tracking-wider text-stone-900">
              Editorial Notice
            </h4>
            <p className="text-[11px] leading-snug text-stone-700 text-justify-newspaper">
              All dispatches are extracted from live Supabase sources, strictly
              deduplicated, and linked directly to primary advisories.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
