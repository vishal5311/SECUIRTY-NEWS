import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import {
  ArticlesEmptyState,
  ArticlesErrorState,
  ArticlesLoadingSkeleton,
  DataStateBanner,
} from "@/components/editorial/DataStateBanner";
import { fetchArticles } from "@/lib/data/articles";
import {
  EDITORIAL_CATEGORIES,
  getCategoryBySlug,
} from "@/lib/data/categories";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  return {
    title: category ? category.name : "Intelligence Desk",
    description:
      category?.description ||
      "Specialized cybersecurity intelligence coverage.",
  };
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  const result = await fetchArticles({ category: slug, limit: 60 });

  const deskTitle =
    category?.name ||
    slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  return (
    <>
      <DataStateBanner
        source={result.source}
        status={result.status}
        errorMessage={result.errorMessage}
      />

      <div className="px-4 py-8 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-typewriter text-xs text-stone-600 hover:text-stone-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Front Page
        </Link>

        <header className="mt-4 mb-8 border-b-2 border-stone-800 pb-6">
          <span className="font-typewriter text-xs uppercase tracking-widest text-stone-600">
            {category?.accentLabel || "INTELLIGENCE DESK"}
          </span>
          <h1 className="mt-1 font-headline text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            {deskTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-sm italic text-stone-600">
            {category?.description ||
              "Targeted cybersecurity reporting, advisories, and technical intelligence."}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {EDITORIAL_CATEGORIES.map((item) => {
              const active = item.slug === slug;
              return (
                <Link
                  key={item.slug}
                  href={`/category/${item.slug}`}
                  className={`border px-3 py-1 font-masthead text-[11px] font-bold uppercase tracking-wider transition-colors ${
                    active
                      ? "border-stone-900 bg-stone-900 text-[#f4f1ea]"
                      : "border-stone-400 bg-paper text-stone-800 hover:border-stone-800"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </header>

        {result.status === "error" && result.articles.length === 0 ? (
          <ArticlesErrorState message={result.errorMessage} />
        ) : result.articles.length === 0 ? (
          <ArticlesEmptyState
            title={`No dispatches in ${deskTitle} yet`}
            description="Articles categorized under this desk will appear automatically once ingested into Supabase."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {result.articles.map((article, idx) => (
              <ArticleCard key={article.id} article={article} index={idx} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default function CategoryPage({ params }: CategoryPageProps) {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-8 sm:px-6">
          <ArticlesLoadingSkeleton count={6} />
        </div>
      }
    >
      <CategoryContent params={params} />
    </Suspense>
  );
}
