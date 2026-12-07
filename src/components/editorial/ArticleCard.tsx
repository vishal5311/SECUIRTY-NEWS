"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Article, ArticleSeverity } from "@/lib/supabase/types";
import { formatEditorialDate } from "@/lib/utils/format";

const SEVERITY_BADGES: Record<
  ArticleSeverity,
  { label: string; className: string }
> = {
  critical: {
    label: "URGENT",
    className: "border-stone-900 bg-stone-900 text-[#f4f1ea]",
  },
  high: {
    label: "HIGH",
    className: "border-stone-800 bg-stone-300/70 text-stone-900",
  },
  advisory: {
    label: "ADVISORY",
    className: "border-stone-700 bg-transparent text-stone-800",
  },
  brief: {
    label: "DISPATCH",
    className: "border-stone-400 bg-transparent text-stone-600",
  },
};

interface ArticleCardProps {
  article: Article;
  compact?: boolean;
  index?: number;
}

export function ArticleCard({
  article,
  compact = false,
  index = 0,
}: ArticleCardProps) {
  const severity = article.severity
    ? SEVERITY_BADGES[article.severity]
    : SEVERITY_BADGES.brief;

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.24, delay: Math.min(index * 0.03, 0.16) }}
      className="group flex h-full flex-col justify-between border border-stone-800/80 bg-paper p-5 transition-colors hover:bg-stone-200/40"
    >
      <div>
        {/* Meta strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-300 pb-2">
          <Link
            href={`/category/${article.categorySlug}`}
            className="font-masthead text-[11px] font-bold uppercase tracking-wider text-stone-800 hover:underline"
          >
            {article.categoryName}
          </Link>
          <span
            className={`border px-1.5 py-0.5 font-typewriter text-[10px] tracking-wider ${severity.className}`}
          >
            {severity.label}
          </span>
        </div>

        {/* Headline */}
        <h3
          className={`mt-3 font-headline font-semibold leading-tight tracking-tight text-stone-900 group-hover:underline decoration-stone-400 underline-offset-4 ${
            compact ? "text-lg" : "text-xl"
          }`}
        >
          <Link href={`/article/${article.slug}`} className="focus:outline-none">
            {article.title}
          </Link>
        </h3>

        {/* Description */}
        {!compact && (
          <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-stone-700 text-justify-newspaper">
            {article.description}
          </p>
        )}
      </div>

      {/* Attribution & Links */}
      <div className="mt-5 border-t border-stone-300 pt-3">
        <div className="flex items-center justify-between gap-2 text-[11px] text-stone-600">
          <span className="truncate font-bold uppercase tracking-wide text-stone-800">
            {article.sourceName}
          </span>
          <span className="shrink-0 font-typewriter text-[10px]">
            {formatEditorialDate(article.publishedAt)}
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-between text-xs">
          <Link
            href={`/article/${article.slug}`}
            className="inline-flex items-center gap-1 font-masthead text-[11px] font-bold uppercase tracking-wider text-stone-900 underline decoration-stone-400 underline-offset-2 hover:decoration-stone-900"
          >
            Read Dispatch
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          {article.originalUrl && article.originalUrl !== "#" && (
            <a
              href={article.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-typewriter text-[10px] text-stone-600 hover:text-stone-950"
            >
              Original
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
