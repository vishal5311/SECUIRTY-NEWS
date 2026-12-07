import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type {
  Article,
  ArticleSeverity,
  ArticlesResult,
  CategoryInfo,
  DbArticle,
  DbCategory,
  DbSource,
} from "@/lib/supabase/types";
import {
  EDITORIAL_CATEGORIES,
  getCategoryBySlug,
  normalizeCategorySlug,
} from "./categories";
import { fetchArticlesFromSupabaseSources } from "./rss";

function pickFirstRelation<T>(value: T | T[] | null | undefined): T | undefined {
  if (!value) return undefined;
  return Array.isArray(value) ? value[0] : value;
}

function estimateReadTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.min(12, Math.ceil(words / 180) + 2));
}

function normalizeSeverity(raw?: string | null): ArticleSeverity {
  const val = raw?.toLowerCase().trim();
  if (
    val === "critical" ||
    val === "high" ||
    val === "advisory" ||
    val === "brief"
  ) {
    return val;
  }
  return "brief";
}

function createSlug(title: string, id: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 72);
  return base ? `${base}-${id.slice(0, 8)}` : id;
}

function normalizeUrlForDedup(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "oc"].forEach(
      (param) => parsed.searchParams.delete(param)
    );
    return `${parsed.hostname.toLowerCase()}${parsed.pathname.replace(/\/+$/, "")}${parsed.search}`;
  } catch {
    return rawUrl.trim().toLowerCase();
  }
}

function normalizeTitleForDedup(title: string): string {
  return title
    .toLowerCase()
    .replace(/\s*-\s*[^-]+$/, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Deduplicates articles strictly by normalized URL and normalized title,
 * keeping the newest record when duplicates exist.
 */
export function deduplicateArticles(articles: Article[]): Article[] {
  const sorted = [...articles].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const unique: Article[] = [];

  for (const article of sorted) {
    const urlKey =
      article.originalUrl && article.originalUrl !== "#"
        ? normalizeUrlForDedup(article.originalUrl)
        : "";
    const titleKey = normalizeTitleForDedup(article.title);

    if (urlKey && seenUrls.has(urlKey)) continue;
    if (titleKey && seenTitles.has(titleKey)) continue;

    if (urlKey) seenUrls.add(urlKey);
    if (titleKey) seenTitles.add(titleKey);
    unique.push(article);
  }

  return unique;
}

export function mapDbArticleToArticle(row: DbArticle): Article {
  const categoryRel = pickFirstRelation<DbCategory>(row.categories);
  const sourceRel = pickFirstRelation<DbSource>(row.sources);

  const rawCategory =
    categoryRel?.slug ||
    categoryRel?.name ||
    row.category_slug ||
    row.category_name ||
    row.category;

  const categorySlug = normalizeCategorySlug(rawCategory);
  const knownCategory = getCategoryBySlug(categorySlug);
  const categoryName =
    categoryRel?.name ||
    row.category_name ||
    knownCategory?.name ||
    "Cybersecurity";

  const description =
    row.description ||
    row.summary ||
    "Intelligence summary available via the original publication link.";

  const content = row.content || row.body || undefined;
  const originalUrl = row.original_url || row.url || row.source_url || "#";

  return {
    id: String(row.id),
    slug: row.slug || createSlug(row.title, String(row.id)),
    title: row.title,
    description,
    content,
    publishedAt:
      row.published_at || row.created_at || new Date().toISOString(),
    sourceName:
      sourceRel?.name || row.source_name || sourceRel?.domain || "Verified Feed",
    sourceUrl: sourceRel?.url || undefined,
    categorySlug,
    categoryName,
    originalUrl,
    isFeatured: Boolean(row.is_featured ?? row.featured),
    isBreaking: Boolean(row.is_breaking),
    severity: normalizeSeverity(row.severity),
    imageUrl: row.image_url || row.thumbnail_url || undefined,
    readTimeMinutes: estimateReadTime(
      `${row.title} ${description} ${content ?? ""}`
    ),
    isSample: false,
  };
}

export interface FetchArticlesOptions {
  category?: string;
  featuredOnly?: boolean;
  limit?: number;
  search?: string;
}

function applyArticleFilters(
  articles: Article[],
  options: FetchArticlesOptions
): Article[] {
  let filtered = deduplicateArticles(articles);

  if (options.category && options.category !== "all") {
    const targetSlug = normalizeCategorySlug(options.category);
    filtered = filtered.filter((item) => item.categorySlug === targetSlug);
  }

  if (options.featuredOnly) {
    filtered = filtered.filter((item) => item.isFeatured);
  }

  if (options.search && options.search.trim().length > 0) {
    const q = options.search.trim().toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.sourceName.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q)
    );
  }

  if (options.limit && options.limit > 0) {
    filtered = filtered.slice(0, options.limit);
  }

  return filtered;
}

/**
 * Extracts all live, deduplicated articles from Supabase `articles` table.
 * If `articles` has 0 rows, extracts live articles directly from the active
 * `sources` RSS feeds configured in Supabase (never using dummy/fake data).
 */
export async function fetchArticles(
  options: FetchArticlesOptions = {}
): Promise<ArticlesResult> {
  const client = getSupabaseClient();

  if (!client || !isSupabaseConfigured()) {
    return {
      articles: [],
      source: "live",
      status: "error",
      errorMessage:
        "Supabase credentials are not configured. Set NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.",
    };
  }

  try {
    let { data, error } = await client
      .from("articles")
      .select("*, categories(*), sources(*)")
      .order("published_at", { ascending: false })
      .limit(500);

    if (error) {
      const retry = await client
        .from("articles")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(500);
      data = retry.data;
      error = retry.error;
    }

    if (error) {
      return {
        articles: [],
        source: "live",
        status: "error",
        errorMessage: error.message,
      };
    }

    const dbArticles =
      (data as DbArticle[] | null | undefined)?.map(mapDbArticleToArticle) ??
      [];

    let combined = dbArticles;
    if (combined.length === 0) {
      combined = await fetchArticlesFromSupabaseSources();
    }

    const filtered = applyArticleFilters(combined, options);

    return {
      articles: filtered,
      source: "live",
      status: filtered.length === 0 ? "empty" : "ok",
    };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to query Supabase articles.";
    return {
      articles: [],
      source: "live",
      status: "error",
      errorMessage: message,
    };
  }
}

export async function fetchArticleBySlugOrId(slugOrId: string): Promise<{
  article: Article | null;
  related: Article[];
  source: "live";
  errorMessage?: string;
}> {
  const result = await fetchArticles({ limit: 500 });
  const match = result.articles.find(
    (item) => item.slug === slugOrId || item.id === slugOrId
  );

  if (!match) {
    return {
      article: null,
      related: [],
      source: "live",
      errorMessage: result.errorMessage,
    };
  }

  const related = result.articles
    .filter(
      (item) =>
        item.id !== match.id && item.categorySlug === match.categorySlug
    )
    .slice(0, 3);

  return {
    article: match,
    related,
    source: "live",
    errorMessage: result.errorMessage,
  };
}

export async function fetchCategories(): Promise<CategoryInfo[]> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured()) {
    return EDITORIAL_CATEGORIES;
  }

  try {
    const { data, error } = await client
      .from("categories")
      .select("id, name, slug, description");

    if (error || !data || data.length === 0) {
      return EDITORIAL_CATEGORIES;
    }

    return (data as DbCategory[]).map((cat) => {
      const slug = normalizeCategorySlug(cat.slug || cat.name);
      const fallback = getCategoryBySlug(slug);
      return {
        slug,
        name: cat.name || fallback?.name || "Cybersecurity",
        description:
          cat.description ||
          fallback?.description ||
          "Cybersecurity intelligence coverage.",
        accentLabel: fallback?.accentLabel,
      };
    });
  } catch {
    return EDITORIAL_CATEGORIES;
  }
}
