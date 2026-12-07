"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Player } from "@remotion/player";
import { Film, MonitorPlay, Smartphone, Terminal } from "lucide-react";
import type { Article } from "@/lib/supabase/types";
import {
  DailyIntelBriefing,
  getDailyBriefingDuration,
} from "@/remotion/compositions/DailyIntelBriefing";
import {
  ArticleShortBrief,
  SHORT_BRIEF_FRAMES,
} from "@/remotion/compositions/ArticleShortBrief";
import type { BriefingVideoArticle } from "@/remotion/types";
import { ArticlesEmptyState } from "@/components/editorial/DataStateBanner";
import { formatEditorialDate } from "@/lib/utils/format";

function toVideoArticle(article: Article): BriefingVideoArticle {
  return {
    id: article.id,
    title: article.title,
    description: article.description,
    publishedAt: article.publishedAt,
    sourceName: article.sourceName,
    categoryName: article.categoryName,
    severity: article.severity,
  };
}

interface BriefingPlayerProps {
  articles: Article[];
}

export function BriefingPlayer({ articles }: BriefingPlayerProps) {
  const [mode, setMode] = useState<"daily" | "short">("daily");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const videoArticles = useMemo(
    () => articles.slice(0, 6).map(toVideoArticle),
    [articles]
  );

  if (videoArticles.length === 0) {
    return (
      <ArticlesEmptyState
        title="No live articles available for video generation"
        description="Connect or ingest articles in Supabase to generate Remotion intelligence briefings."
      />
    );
  }

  const activeArticle = videoArticles[selectedIndex] || videoArticles[0];
  const dailyDuration = getDailyBriefingDuration(videoArticles.length);

  return (
    <div className="space-y-8">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-stone-800 bg-stone-200/40 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("daily")}
            className={`inline-flex items-center gap-2 border px-3.5 py-2 font-masthead text-xs font-bold uppercase tracking-wider transition-colors ${
              mode === "daily"
                ? "border-stone-900 bg-stone-900 text-[#f4f1ea]"
                : "border-stone-400 bg-paper text-stone-800 hover:border-stone-800"
            }`}
          >
            <MonitorPlay className="h-4 w-4" />
            Daily Broadcast (16:9)
          </button>
          <button
            type="button"
            onClick={() => setMode("short")}
            className={`inline-flex items-center gap-2 border px-3.5 py-2 font-masthead text-xs font-bold uppercase tracking-wider transition-colors ${
              mode === "short"
                ? "border-stone-900 bg-stone-900 text-[#f4f1ea]"
                : "border-stone-400 bg-paper text-stone-800 hover:border-stone-800"
            }`}
          >
            <Smartphone className="h-4 w-4" />
            Article Short (9:16)
          </button>
        </div>

        <div className="flex items-center gap-2 font-typewriter text-xs text-stone-700">
          <Film className="h-4 w-4 text-stone-900" />
          <span>
            {videoArticles.length} Deduplicated Live Dispatches Loaded
          </span>
        </div>
      </div>

      {/* Main Player + Playlist Grid */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="border-2 border-stone-900 bg-stone-900 p-2.5">
            {mode === "daily" ? (
              <div className="aspect-video w-full overflow-hidden">
                <Player
                  key={`daily-${videoArticles[0].id}`}
                  component={DailyIntelBriefing}
                  inputProps={{
                    articles: videoArticles,
                    editionTitle: "Daily Cybersecurity Intelligence Briefing",
                    generatedAt: videoArticles[0].publishedAt,
                  }}
                  durationInFrames={dailyDuration}
                  compositionWidth={1920}
                  compositionHeight={1080}
                  fps={30}
                  controls
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
            ) : (
              <div className="mx-auto max-w-[360px] overflow-hidden border border-stone-700">
                <div className="aspect-[9/16] w-full">
                  <Player
                    key={`short-${activeArticle.id}`}
                    component={ArticleShortBrief}
                    inputProps={{ article: activeArticle }}
                    durationInFrames={SHORT_BRIEF_FRAMES}
                    compositionWidth={1080}
                    compositionHeight={1920}
                    fps={30}
                    controls
                    style={{ width: "100%", height: "100%" }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Live Dispatch Selector */}
        <aside className="flex flex-col justify-between border border-stone-800 bg-paper p-5 lg:col-span-4">
          <div>
            <h2 className="border-b border-stone-800 pb-2.5 font-masthead text-xs font-bold uppercase tracking-wider text-stone-900">
              {mode === "daily"
                ? "Dispatches Included in Broadcast"
                : "Select Dispatch for 9:16 Short"}
            </h2>
            <div className="mt-3 divide-y divide-stone-300">
              {articles.slice(0, 6).map((item, idx) => {
                const isSelected = idx === selectedIndex && mode === "short";
                return (
                  <div key={item.id} className="py-3 first:pt-1 last:pb-1">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedIndex(idx);
                        setMode("short");
                      }}
                      className={`w-full text-left transition-colors ${
                        isSelected
                          ? "font-bold text-stone-950 underline"
                          : "text-stone-800 hover:underline"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-typewriter text-[10px] uppercase text-stone-600">
                        <span>{item.categoryName}</span>
                        <span>{formatEditorialDate(item.publishedAt)}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 font-headline text-sm font-semibold leading-snug">
                        {item.title}
                      </p>
                    </button>
                    <div className="mt-1.5 flex items-center justify-between text-[11px] text-stone-600">
                      <span>{item.sourceName}</span>
                      <Link
                        href={`/article/${item.slug}`}
                        className="font-masthead text-[10px] font-bold uppercase underline hover:text-stone-950"
                      >
                        Read Brief →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 border border-stone-800 bg-stone-200/50 p-3.5 text-xs text-stone-700">
            <div className="flex items-center gap-1.5 font-masthead text-[11px] font-bold uppercase tracking-wider text-stone-900">
              <Terminal className="h-3.5 w-3.5" />
              Export MP4 Locally
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed">
              Run{" "}
              <code className="border border-stone-400 bg-paper px-1.5 py-0.5 font-typewriter text-stone-900">
                npm run remotion:render
              </code>{" "}
              to extract live Supabase articles and render an MP4 broadcast into{" "}
              <code className="font-typewriter text-stone-900">out/</code>.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
