"use client";

import Link from "next/link";
import { Player } from "@remotion/player";
import { ArrowRight, Film } from "lucide-react";
import type { Article } from "@/lib/supabase/types";
import {
  DailyIntelBriefing,
  getDailyBriefingDuration,
} from "@/remotion/compositions/DailyIntelBriefing";
import { formatEditorialDate } from "@/lib/utils/format";
import { SectionHeader } from "./SectionHeader";

interface VideoNewsroomSectionProps {
  articles: Article[];
}

export function VideoNewsroomSection({ articles }: VideoNewsroomSectionProps) {
  const videoArticles = articles.slice(0, 5).map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    publishedAt: item.publishedAt,
    sourceName: item.sourceName,
    categoryName: item.categoryName,
    severity: item.severity,
  }));

  if (videoArticles.length === 0) {
    return null;
  }

  const duration = getDailyBriefingDuration(videoArticles.length);

  return (
    <section className="border-t-2 border-stone-800 bg-stone-200/35 px-4 py-10 sm:px-6">
      <SectionHeader
        kicker="REMOTION VIDEO NEWSROOM"
        title="Live Video Intelligence Briefing"
        description="Auto-assembled 16:9 broadcast generated directly from deduplicated live Supabase dispatches."
        href="/videos"
        linkLabel="Open Video Studio"
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="border-2 border-stone-900 bg-stone-900 p-2 lg:col-span-7">
          <div className="aspect-video w-full overflow-hidden">
            <Player
              key={`home-daily-${videoArticles[0].id}`}
              component={DailyIntelBriefing}
              inputProps={{
                articles: videoArticles,
                editionTitle: "Daily Cybersecurity Intelligence Briefing",
                generatedAt: videoArticles[0].publishedAt,
              }}
              durationInFrames={duration}
              compositionWidth={1920}
              compositionHeight={1080}
              fps={30}
              controls
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>

        <div className="flex flex-col justify-between border border-stone-800 bg-paper p-5 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 border-b border-stone-800 pb-2 font-masthead text-xs font-bold uppercase tracking-wider text-stone-900">
              <Film className="h-4 w-4" />
              <span>Featured in This Broadcast</span>
            </div>

            <div className="mt-3 divide-y divide-stone-300">
              {articles.slice(0, 4).map((item) => (
                <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between font-typewriter text-[10px] uppercase text-stone-600">
                    <span>{item.categoryName}</span>
                    <span>{formatEditorialDate(item.publishedAt)}</span>
                  </div>
                  <Link
                    href={`/article/${item.slug}`}
                    className="mt-1 block font-headline text-base font-semibold leading-snug text-stone-900 hover:underline"
                  >
                    {item.title}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-stone-300 pt-4">
            <Link
              href="/videos"
              className="inline-flex items-center gap-2 border border-stone-900 bg-stone-900 px-4 py-2 font-masthead text-xs font-bold uppercase tracking-wider text-[#f4f1ea] transition-colors hover:bg-stone-800"
            >
              Open Video Studio &amp; 9:16 Shorts
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
