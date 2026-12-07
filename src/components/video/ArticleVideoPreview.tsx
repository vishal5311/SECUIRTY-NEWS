"use client";

import { Player } from "@remotion/player";
import { Film } from "lucide-react";
import type { Article } from "@/lib/supabase/types";
import {
  ArticleShortBrief,
  SHORT_BRIEF_FRAMES,
} from "@/remotion/compositions/ArticleShortBrief";

export function ArticleVideoPreview({ article }: { article: Article }) {
  return (
    <div className="border-2 border-stone-800 bg-stone-200/35 p-5">
      <div className="mb-4 flex items-center justify-between border-b border-stone-400 pb-2">
        <div className="flex items-center gap-2">
          <Film className="h-4 w-4 text-stone-900" />
          <h2 className="font-masthead text-xs font-bold uppercase tracking-wider text-stone-900">
            Remotion Video Briefing (9:16)
          </h2>
        </div>
        <span className="font-typewriter text-[11px] text-stone-600">
          30 FPS • Live Article Props
        </span>
      </div>

      <div className="mx-auto max-w-[300px] overflow-hidden border-2 border-stone-900 bg-stone-900">
        <div className="aspect-[9/16] w-full">
          <Player
            key={`article-short-${article.id}`}
            component={ArticleShortBrief}
            inputProps={{
              article: {
                id: article.id,
                title: article.title,
                description: article.description,
                publishedAt: article.publishedAt,
                sourceName: article.sourceName,
                categoryName: article.categoryName,
                severity: article.severity,
              },
            }}
            durationInFrames={SHORT_BRIEF_FRAMES}
            compositionWidth={1080}
            compositionHeight={1920}
            fps={30}
            controls
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      </div>
    </div>
  );
}
