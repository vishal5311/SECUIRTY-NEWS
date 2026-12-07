import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ArticlesEmptyState,
  ArticlesErrorState,
  ArticlesLoadingSkeleton,
  DataStateBanner,
} from "@/components/editorial/DataStateBanner";
import { LatestNewsFeed } from "@/components/editorial/LatestNewsFeed";
import { fetchArticles } from "@/lib/data/articles";

export const metadata: Metadata = {
  title: "Latest Wire",
  description:
    "Chronological stream of cybersecurity, financial security, blockchain, government advisory, and threat research dispatches.",
};

async function LatestNewsContent() {
  const result = await fetchArticles({ limit: 100 });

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
            CHRONOLOGICAL WIRE
          </span>
          <h1 className="mt-1 font-headline text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Latest Security Intelligence
          </h1>
          <p className="mt-2 max-w-2xl text-sm italic text-stone-600">
            All ingested cybersecurity dispatches ordered by publication date,
            with source attribution and desk filtering.
          </p>
        </header>

        {result.status === "error" && result.articles.length === 0 ? (
          <ArticlesErrorState message={result.errorMessage} />
        ) : result.articles.length === 0 ? (
          <ArticlesEmptyState />
        ) : (
          <LatestNewsFeed initialArticles={result.articles} />
        )}
      </div>
    </>
  );
}

export default function LatestNewsPage() {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-8 sm:px-6">
          <ArticlesLoadingSkeleton count={9} />
        </div>
      }
    >
      <LatestNewsContent />
    </Suspense>
  );
}
