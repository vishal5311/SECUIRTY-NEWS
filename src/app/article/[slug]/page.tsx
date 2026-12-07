import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Calendar, Clock, ExternalLink, Tag } from "lucide-react";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { DataStateBanner } from "@/components/editorial/DataStateBanner";
import { ArticleVideoPreview } from "@/components/video/ArticleVideoPreview";
import { fetchArticleBySlugOrId } from "@/lib/data/articles";
import { formatEditorialDateTime } from "@/lib/utils/format";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { article } = await fetchArticleBySlugOrId(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.description,
  };
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { article, related, source, errorMessage } =
    await fetchArticleBySlugOrId(slug);

  if (!article) {
    notFound();
  }

  const paragraphs = (article.content || article.description)
    .split(/\n\n+/)
    .filter(Boolean);

  const firstParagraph = paragraphs[0] || "";
  const restParagraphs = paragraphs.slice(1);

  return (
    <>
      <DataStateBanner
        source={source}
        status={errorMessage ? "error" : "ok"}
        errorMessage={errorMessage}
      />

      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-stone-300 pb-3">
          <Link
            href="/latest"
            className="inline-flex items-center gap-1.5 font-typewriter text-xs text-stone-600 hover:text-stone-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Latest Wire
          </Link>

          <Link
            href={`/category/${article.categorySlug}`}
            className="inline-flex items-center gap-1.5 border border-stone-800 px-2.5 py-0.5 font-masthead text-[11px] font-bold uppercase tracking-wider text-stone-900 hover:bg-stone-900 hover:text-[#f4f1ea]"
          >
            <Tag className="h-3 w-3" />
            {article.categoryName}
          </Link>
        </div>

        {/* Header */}
        <header className="border-b-2 border-stone-800 pb-6">
          <h1 className="font-headline text-3xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl">
            {article.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-stone-300 pt-4 text-xs text-stone-700">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-bold uppercase tracking-wide text-stone-900">
                Source: {article.sourceName}
              </span>
              <span className="inline-flex items-center gap-1.5 font-typewriter text-[11px]">
                <Calendar className="h-3.5 w-3.5 text-stone-600" />
                {formatEditorialDateTime(article.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1.5 font-typewriter text-[11px]">
                <Clock className="h-3.5 w-3.5 text-stone-600" />
                {article.readTimeMinutes} min read
              </span>
            </div>

            {article.originalUrl && article.originalUrl !== "#" && (
              <a
                href={article.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-stone-900 bg-stone-900 px-3.5 py-1.5 font-masthead text-[11px] font-bold uppercase tracking-wider text-[#f4f1ea] transition-colors hover:bg-stone-800"
              >
                Read Original Report
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* Body with Newspaper Drop-cap */}
        <div className="mt-8 space-y-5 text-base leading-relaxed text-stone-800 text-justify-newspaper">
          {firstParagraph && (
            <p>
              <span className="float-left mr-2 mt-[-6px] font-masthead text-6xl leading-[0.85] text-stone-900">
                {firstParagraph.charAt(0)}
              </span>
              {firstParagraph.slice(1)}
            </p>
          )}
          {restParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Remotion Video Briefing */}
        <div className="mt-10">
          <ArticleVideoPreview article={article} />
        </div>

        {/* Attribution Box */}
        <aside className="mt-10 border-2 border-stone-800 bg-stone-200/40 p-6">
          <h2 className="font-masthead text-xs font-bold uppercase tracking-wider text-stone-900">
            Primary Source Attribution
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-stone-700 text-justify-newspaper">
            This intelligence dispatch is attributed to{" "}
            <strong className="text-stone-950">{article.sourceName}</strong>.
            Security teams should consult the original publication for full
            indicators of compromise (IOCs), patch versions, and remediation
            guidance.
          </p>
          {article.originalUrl && article.originalUrl !== "#" && (
            <a
              href={article.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 break-all font-typewriter text-xs text-stone-900 underline hover:text-stone-700"
            >
              {article.originalUrl}
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </a>
          )}
        </aside>
      </article>

      {/* Related Dispatches */}
      {related.length > 0 && (
        <section className="border-t-2 border-stone-800 bg-stone-200/30 px-4 py-10 sm:px-6">
          <h2 className="mb-6 font-headline text-2xl font-bold text-stone-900">
            Related in {article.categoryName}
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((item, idx) => (
              <ArticleCard key={item.id} article={item} index={idx} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default function ArticlePage({ params }: ArticlePageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl space-y-4 px-4 py-12 sm:px-6 animate-pulse">
          <div className="h-4 w-32 bg-stone-300" />
          <div className="h-10 w-5/6 bg-stone-300" />
          <div className="h-5 w-2/3 bg-stone-300/80" />
          <div className="mt-8 h-48 w-full bg-stone-300/60" />
        </div>
      }
    >
      <ArticleContent params={params} />
    </Suspense>
  );
}
