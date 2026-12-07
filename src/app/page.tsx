import { Suspense } from "react";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { BreakingTicker } from "@/components/editorial/BreakingTicker";
import {
  ArticlesEmptyState,
  ArticlesErrorState,
  ArticlesLoadingSkeleton,
  DataStateBanner,
} from "@/components/editorial/DataStateBanner";
import { FeaturedStory } from "@/components/editorial/FeaturedStory";
import { SectionHeader } from "@/components/editorial/SectionHeader";
import { TodaysLiveHighlights } from "@/components/editorial/TodaysLiveHighlights";
import { VideoNewsroomSection } from "@/components/editorial/VideoNewsroomSection";
import { fetchArticles } from "@/lib/data/articles";
import type { Article } from "@/lib/supabase/types";

function selectByCategory(
  articles: Article[],
  slug: string,
  limit = 3
): Article[] {
  return articles.filter((a) => a.categorySlug === slug).slice(0, limit);
}

function HomepageSkeleton() {
  return (
    <div className="space-y-10 px-4 py-8 sm:px-6">
      <div className="h-72 w-full animate-pulse border border-stone-400 bg-stone-200/50" />
      <ArticlesLoadingSkeleton count={6} />
    </div>
  );
}

async function HomepageContent() {
  const result = await fetchArticles({ limit: 100 });
  const { articles, source, status, errorMessage } = result;

  if (status === "error" && articles.length === 0) {
    return (
      <div className="px-4 py-12 sm:px-6">
        <ArticlesErrorState message={errorMessage} />
      </div>
    );
  }

  if (status === "empty" || articles.length === 0) {
    return (
      <>
        <DataStateBanner source={source} status={status} />
        <div className="px-4 py-12 sm:px-6">
          <ArticlesEmptyState
            title="No articles published yet"
            description="Your Supabase articles table is connected and currently empty. Published cybersecurity dispatches will appear here automatically."
          />
        </div>
        <VideoNewsroomSection articles={[]} />
      </>
    );
  }

  const breakingPool = articles.filter((a) => a.isBreaking);
  const tickerArticles =
    breakingPool.length > 0 ? breakingPool : articles.slice(0, 6);

  // Strictly track used IDs across top editorial blocks so no article repeats
  const usedIds = new Set<string>();

  const featuredArticle = articles.find((a) => a.isFeatured) || articles[0];
  usedIds.add(featuredArticle.id);

  const secondaryFeatured = articles
    .filter((a) => !usedIds.has(a.id))
    .slice(0, 4);
  secondaryFeatured.forEach((a) => usedIds.add(a.id));

  const todaysHighlights = articles
    .filter((a) => !usedIds.has(a.id))
    .slice(0, 4);
  todaysHighlights.forEach((a) => usedIds.add(a.id));

  const latestArticles = articles
    .filter((a) => !usedIds.has(a.id))
    .slice(0, 6);
  latestArticles.forEach((a) => usedIds.add(a.id));

  const financialArticles = selectByCategory(articles, "financial-security", 3);
  const cryptoArticles = selectByCategory(articles, "crypto-blockchain", 3);
  const governmentArticles = selectByCategory(
    articles,
    "government-advisories",
    3
  );
  const threatArticles = selectByCategory(articles, "threat-research", 3);

  return (
    <>
      <DataStateBanner
        source={source}
        status={status}
        errorMessage={errorMessage}
      />

      <BreakingTicker articles={tickerArticles} />

      <FeaturedStory
        featured={featuredArticle}
        secondary={secondaryFeatured}
        totalLiveCount={articles.length}
        videoArticles={articles.slice(0, 5)}
      />

      {/* Today's Live Highlights */}
      <TodaysLiveHighlights articles={todaysHighlights} />

      {/* Latest Cybersecurity Articles */}
      <section className="px-4 py-10 sm:px-6">
        <SectionHeader
          kicker="LATEST DISPATCHES"
          title="Latest Cybersecurity Articles"
          description="Real-time security reporting, vulnerability disclosures, and infrastructure defense updates."
          href="/latest"
          linkLabel="All Latest News"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {latestArticles.map((article, idx) => (
            <ArticleCard key={article.id} article={article} index={idx} />
          ))}
        </div>
      </section>

      {/* Financial Security Updates & Crypto/Blockchain Security */}
      <section className="border-t border-stone-800 bg-stone-200/25 px-4 py-10 sm:px-6">
        <div className="space-y-12">
          <div>
            <SectionHeader
              kicker="BFSI & PAYMENT INFRASTRUCTURE"
              title="Financial Security Updates"
              description="Banking fraud intelligence, UPI & payment rail resilience, and RBI cyber directives."
              href="/category/financial-security"
              linkLabel="Financial Desk"
            />
            {financialArticles.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-3">
                {financialArticles.map((article, idx) => (
                  <ArticleCard key={article.id} article={article} index={idx} />
                ))}
              </div>
            ) : (
              <ArticlesEmptyState
                title="No financial security dispatches yet"
                description="Financial security articles will appear here once ingested."
              />
            )}
          </div>

          <div>
            <SectionHeader
              kicker="WEB3 & ON-CHAIN FORENSICS"
              title="Crypto & Blockchain Security"
              description="Smart contract vulnerabilities, custody security, and digital asset threat monitoring."
              href="/category/crypto-blockchain"
              linkLabel="Blockchain Desk"
            />
            {cryptoArticles.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-3">
                {cryptoArticles.map((article, idx) => (
                  <ArticleCard key={article.id} article={article} index={idx} />
                ))}
              </div>
            ) : (
              <ArticlesEmptyState
                title="No crypto & blockchain dispatches yet"
                description="Blockchain security reports will appear here once ingested."
              />
            )}
          </div>
        </div>
      </section>

      {/* Government Advisories & Threat Research */}
      <section className="border-t border-stone-800 px-4 py-10 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              kicker="CERT-IN & PUBLIC SECTOR"
              title="Government Advisories"
              href="/category/government-advisories"
              linkLabel="All Advisories"
            />
            {governmentArticles.length > 0 ? (
              <div className="space-y-4">
                {governmentArticles.map((article, idx) => (
                  <ArticleCard key={article.id} article={article} index={idx} />
                ))}
              </div>
            ) : (
              <ArticlesEmptyState
                title="No government advisories yet"
                description="Official CERT-In and public-sector bulletins will appear here."
              />
            )}
          </div>

          <div>
            <SectionHeader
              kicker="APT & MALWARE ANALYSIS"
              title="Threat Research"
              href="/category/threat-research"
              linkLabel="All Research"
            />
            {threatArticles.length > 0 ? (
              <div className="space-y-4">
                {threatArticles.map((article, idx) => (
                  <ArticleCard key={article.id} article={article} index={idx} />
                ))}
              </div>
            ) : (
              <ArticlesEmptyState
                title="No threat research reports yet"
                description="Adversary campaign tracking and malware research will appear here."
              />
            )}
          </div>
        </div>
      </section>

      {/* Video Newsroom */}
      <VideoNewsroomSection articles={articles} />
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomepageSkeleton />}>
      <HomepageContent />
    </Suspense>
  );
}
