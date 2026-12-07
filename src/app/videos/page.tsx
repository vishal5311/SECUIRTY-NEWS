import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ArticlesEmptyState,
  ArticlesErrorState,
  ArticlesLoadingSkeleton,
  DataStateBanner,
} from "@/components/editorial/DataStateBanner";
import { BriefingPlayer } from "@/components/video/BriefingPlayer";
import { fetchArticles } from "@/lib/data/articles";

export const metadata: Metadata = {
  title: "Video Newsroom",
  description:
    "India Security Intelligence Video Newsroom — live Remotion briefings generated from deduplicated Supabase cybersecurity dispatches.",
};

async function VideosContent() {
  const result = await fetchArticles({ limit: 30 });

  return (
    <>
      <DataStateBanner
        source={result.source}
        status={result.status}
        errorMessage={result.errorMessage}
      />

      <div className="px-4 py-8 sm:px-6">
        <header className="mb-8 border-b-2 border-stone-800 pb-5">
          <span className="font-typewriter text-xs uppercase tracking-widest text-stone-600">
            REMOTION VIDEO NEWSROOM
          </span>
          <h1 className="mt-1 font-headline text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Live Intelligence Video Briefings
          </h1>
          <p className="mt-2 max-w-2xl text-sm italic text-stone-600">
            Programmatic 16:9 broadcasts and 9:16 vertical briefings generated
            directly from deduplicated live Supabase dispatches.
          </p>
        </header>

        {result.status === "error" && result.articles.length === 0 ? (
          <ArticlesErrorState message={result.errorMessage} />
        ) : result.articles.length === 0 ? (
          <ArticlesEmptyState />
        ) : (
          <BriefingPlayer articles={result.articles} />
        )}
      </div>
    </>
  );
}

export default function VideosPage() {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-8 sm:px-6">
          <ArticlesLoadingSkeleton count={3} />
        </div>
      }
    >
      <VideosContent />
    </Suspense>
  );
}
