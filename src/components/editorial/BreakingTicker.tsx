"use client";

import Link from "next/link";
import type { Article } from "@/lib/supabase/types";
import { formatEditorialDateTime } from "@/lib/utils/format";

interface BreakingTickerProps {
  articles: Article[];
}

export function BreakingTicker({ articles }: BreakingTickerProps) {
  const tickerItems = articles.slice(0, 6);
  if (tickerItems.length === 0) return null;

  const loopItems = [...tickerItems, ...tickerItems];

  return (
    <div className="border-b border-stone-800 bg-stone-200/45">
      <div className="flex items-center overflow-hidden px-4 sm:px-6">
        <div className="z-10 flex shrink-0 items-center gap-2 border-r border-stone-800 bg-stone-900 px-3 py-1.5 text-[#f4f1ea]">
          <span className="font-typewriter text-[11px] uppercase tracking-widest">
            Telegraph Wire
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden py-1.5 pl-4">
          <div className="animate-ticker flex items-center gap-8">
            {loopItems.map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={`/article/${item.slug}`}
                className="group flex shrink-0 items-center gap-2.5 text-xs text-stone-800 hover:text-stone-950"
              >
                <span className="border border-stone-800 px-1.5 py-0.5 font-typewriter text-[10px] uppercase">
                  {item.categoryName}
                </span>
                <span className="max-w-md truncate font-headline font-semibold group-hover:underline">
                  {item.title}
                </span>
                <span className="font-typewriter text-[10px] text-stone-600">
                  {formatEditorialDateTime(item.publishedAt)}
                </span>
                <span className="text-stone-400">•</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
