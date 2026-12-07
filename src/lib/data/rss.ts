import { getSupabaseClient } from "@/lib/supabase/client";
import type { Article, ArticleSeverity } from "@/lib/supabase/types";
import { getCategoryBySlug } from "./categories";

interface SupabaseSourceRow {
  id: string;
  source_code?: string | null;
  name: string;
  website_url?: string | null;
  feed_url?: string | null;
  source_type?: string | null;
  is_active?: boolean | null;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block: string, tag: string): string {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const match = block.match(regex);
  return match ? decodeHtmlEntities(match[1]) : "";
}

function classifyArticle(
  title: string,
  description: string,
  source: SupabaseSourceRow
): { categorySlug: string; severity: ArticleSeverity } {
  const text = `${title} ${description}`.toLowerCase();
  const code = (source.source_code || "").toUpperCase();
  const name = source.name.toLowerCase();

  let categorySlug = "cybersecurity";
  if (
    name.includes("reserve bank") ||
    code === "GOV04" ||
    /\b(rbi|upi|bank|banking|fintech|payment|fraud|npci|sebi|financial)\b/.test(
      text
    )
  ) {
    categorySlug = "financial-security";
  } else if (
    /\b(crypto|blockchain|web3|defi|smart contract|bitcoin|ethereum|token|wallet|exchange)\b/.test(
      text
    )
  ) {
    categorySlug = "crypto-blockchain";
  } else if (
    source.source_type === "government" ||
    code.startsWith("GOV") ||
    /\b(cert-in|i4c|advisory|circular|directive|ministry|meitY|government|cca)\b/.test(
      text
    )
  ) {
    categorySlug = "government-advisories";
  } else if (
    name.includes("cloudsek") ||
    name.includes("seqrite") ||
    /\b(apt|malware|ransomware|zero-day|cve-|exploit|threat|phishing|campaign|vulnerability)\b/.test(
      text
    )
  ) {
    categorySlug = "threat-research";
  }

  let severity: ArticleSeverity = "brief";
  if (
    /\b(critical|zero-day|emergency|ransomware|breach|urgent|cert-in)\b/.test(
      text
    )
  ) {
    severity = "critical";
  } else if (/\b(high|vulnerability|exploit|attack|fraud|malware)\b/.test(text)) {
    severity = "high";
  } else if (categorySlug === "government-advisories") {
    severity = "advisory";
  }

  return { categorySlug, severity };
}

function createStableId(url: string, title: string): string {
  const raw = `${url}|${title}`.toLowerCase();
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `src-${(hash >>> 0).toString(16)}`;
}

function createSlug(title: string, id: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 68);
  return base ? `${base}-${id}` : id;
}

async function fetchSingleFeed(source: SupabaseSourceRow): Promise<Article[]> {
  if (!source.feed_url) return [];

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const res = await fetch(source.feed_url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "IndiaSecurityIntelligence/1.0",
        Accept: "application/rss+xml, application/xml, text/xml",
      },
      cache: "no-store",
    });
    clearTimeout(timer);

    if (!res.ok) return [];
    const xml = await res.text();
    const itemBlocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || [];

    const parsed: Article[] = [];
    for (const block of itemBlocks.slice(0, 12)) {
      const title = extractTag(block, "title");
      const link = extractTag(block, "link");
      if (!title || !link) continue;

      const rawDesc = extractTag(block, "description");
      const description =
        rawDesc && rawDesc.length > 20
          ? rawDesc
          : `Reported by ${source.name}. View the original intelligence dispatch for full technical details.`;
      const pubDateRaw = extractTag(block, "pubDate");
      const parsedDate = pubDateRaw ? new Date(pubDateRaw) : new Date();
      const publishedAt = Number.isNaN(parsedDate.getTime())
        ? new Date().toISOString()
        : parsedDate.toISOString();

      const { categorySlug, severity } = classifyArticle(
        title,
        description,
        source
      );
      const categoryInfo = getCategoryBySlug(categorySlug);
      const id = createStableId(link, title);

      parsed.push({
        id,
        slug: createSlug(title, id),
        title,
        description,
        publishedAt,
        sourceName: source.name,
        sourceUrl: source.website_url || undefined,
        categorySlug,
        categoryName: categoryInfo?.name || "Cybersecurity",
        originalUrl: link,
        isFeatured: severity === "critical",
        isBreaking: severity === "critical" || severity === "high",
        severity,
        readTimeMinutes: Math.max(
          2,
          Math.min(8, Math.ceil((title.length + description.length) / 350) + 2)
        ),
        isSample: false,
      });
    }

    return parsed;
  } catch {
    return [];
  }
}

/**
 * Queries active `sources` from Supabase and extracts live RSS articles
 * directly from their configured `feed_url`s (zero dummy/fake data).
 */
export async function fetchArticlesFromSupabaseSources(): Promise<Article[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data: sources, error } = await client
    .from("sources")
    .select("id, source_code, name, website_url, feed_url, source_type, is_active")
    .eq("is_active", true);

  if (error || !sources || sources.length === 0) {
    return [];
  }

  const results = await Promise.all(
    (sources as SupabaseSourceRow[]).map((src) => fetchSingleFeed(src))
  );

  return results.flat();
}
