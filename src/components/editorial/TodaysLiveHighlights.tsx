"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Radio } from "lucide-react";
import type { Article } from "@/lib/supabase/types";
import { formatEditorialDateTime } from "@/lib/utils/format";

interface TodaysLiveHighlightsProps {
  articles: Article[];
}

export function TodaysLiveHighlights({ articles }: TodaysLiveHighlightsProps) {
  if (articles.length === 0) return null;

  return (
    <section
      aria-label="Today's live highlights"
      className="border-b-2 border-stone-800 bg-stone-200/30 px-4 py-8 sm:px-6"
    >
      <div className="mb-6 flex flex-col justify-between gap-2 border-b border-stone-800 pb-3 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 font-typewriter text-[11px] uppercase tracking-widest text-stone-700">
            <Radio className="h-3.5 w-3.5 text-stone-900" />
            Today&apos;s Live Highlights
          </span>
          <h2 className="mt-1 font-headline text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            Live Intelligence Highlights
          </h2>
          <p className="mt-0.5 text-xs italic text-stone-600">
            Real-time deduplicated dispatches from Indian and global security
            feeds.
          </p>
        </div>

        <Link
          href="/latest"
          className="font-masthead text-xs font-bold uppercase tracking-wider text-stone-900 underline decoration-stone-400 underline-offset-4 hover:decoration-stone-900"
        >
          Full Live Wire →
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {articles.slice(0, 4).map((article, idx) => (
          <motion.article
            key={article.id}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.22, delay: idx * 0.04 }}
            className="group flex flex-col justify-between border border-stone-800/80 bg-paper p-4 transition-colors hover:bg-stone-200/50"
          >
            <div>
              <div className="flex items-center justify-between border-b border-stone-300 pb-1.5">
                <Link
                  href={`/category/${article.categorySlug}`}
                  className="font-masthead text-[10px] font-bold uppercase tracking-wider text-stone-800 hover:underline"
                >
                  {article.categoryName}
                </Link>
                <span className="font-typewriter text-[10px] text-stone-600">
                  No. {idx + 1}
                </span>
              </div>

              <h3 className="mt-2.5 font-headline text-base font-semibold leading-snug text-stone-900 group-hover:underline decoration-stone-400 underline-offset-2">
                <Link href={`/article/${article.slug}`}>{article.title}</Link>
              </h3>
            </div>

            <div className="mt-4 border-t border-stone-300 pt-2.5">
              <div className="truncate text-[11px] font-bold uppercase tracking-wide text-stone-800">
                {article.sourceName}
              </div>
              <div className="mt-0.5 font-typewriter text-[10px] text-stone-600">
                {formatEditorialDateTime(article.publishedAt)}
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs">
                <Link
                  href={`/article/${article.slug}`}
                  className="inline-flex items-center gap-1 font-masthead text-[10px] font-bold uppercase tracking-wider text-stone-900 underline decoration-stone-400"
                >
                  Brief
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
                {article.originalUrl && article.originalUrl !== "#" && (
                  <a
                    href={article.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-typewriter text-[10px] text-stone-600 hover:text-stone-950"
                  >
                    Source
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
