"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { ArticlesEmptyState } from "@/components/editorial/DataStateBanner";
import { EDITORIAL_CATEGORIES } from "@/lib/data/categories";
import type { Article } from "@/lib/supabase/types";

interface LatestNewsFeedProps {
  initialArticles: Article[];
}

export function LatestNewsFeed({ initialArticles }: LatestNewsFeedProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === "all" || article.categorySlug === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.sourceName.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [initialArticles, selectedCategory, query]);

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 border border-stone-800 bg-stone-200/35 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`border px-3 py-1 font-masthead text-[11px] font-bold uppercase tracking-wider transition-colors ${
              selectedCategory === "all"
                ? "border-stone-900 bg-stone-900 text-[#f4f1ea]"
                : "border-stone-400 bg-paper text-stone-800 hover:border-stone-800"
            }`}
          >
            All Desks
          </button>
          {EDITORIAL_CATEGORIES.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => setSelectedCategory(category.slug)}
              className={`border px-3 py-1 font-masthead text-[11px] font-bold uppercase tracking-wider transition-colors ${
                selectedCategory === category.slug
                  ? "border-stone-900 bg-stone-900 text-[#f4f1ea]"
                  : "border-stone-400 bg-paper text-stone-800 hover:border-stone-800"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by keyword or source..."
            aria-label="Filter articles"
            className="w-full border border-stone-800 bg-paper py-1.5 pl-9 pr-8 font-typewriter text-xs text-stone-900 placeholder:text-stone-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-900"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between font-typewriter text-xs text-stone-600">
        <span>
          SHOWING {filteredArticles.length}{" "}
          {filteredArticles.length === 1 ? "DISPATCH" : "DISPATCHES"}
        </span>
        {(selectedCategory !== "all" || query) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setQuery("");
            }}
            className="underline hover:text-stone-950"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Grid or Empty State */}
      {filteredArticles.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article, idx) => (
            <ArticleCard key={article.id} article={article} index={idx} />
          ))}
        </div>
      ) : (
        <ArticlesEmptyState
          title="No matching dispatches"
          description="Try clearing your search query or selecting a different intelligence desk."
        />
      )}
    </div>
  );
}
