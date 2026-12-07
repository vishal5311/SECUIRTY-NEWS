import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split("\n")) {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (match) {
      const key = match[1].trim();
      const val = match[2].trim();
      if (!process.env[key]) process.env[key] = val;
    }
  }
}

function decodeHtml(input) {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? decodeHtml(match[1]) : "";
}

function normalizeUrl(raw) {
  try {
    const u = new URL(raw);
    ["utm_source", "utm_medium", "utm_campaign", "oc"].forEach((p) =>
      u.searchParams.delete(p)
    );
    return `${u.hostname.toLowerCase()}${u.pathname.replace(/\/+$/, "")}${u.search}`;
  } catch {
    return raw.trim().toLowerCase();
  }
}

function normalizeTitle(title) {
  return title
    .toLowerCase()
    .replace(/\s*-\s*[^-]+$/, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function deduplicate(items) {
  const sorted = [...items].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  const seenUrls = new Set();
  const seenTitles = new Set();
  const out = [];
  for (const item of sorted) {
    const u = item.originalUrl ? normalizeUrl(item.originalUrl) : "";
    const t = normalizeTitle(item.title);
    if ((u && seenUrls.has(u)) || (t && seenTitles.has(t))) continue;
    if (u) seenUrls.add(u);
    if (t) seenTitles.add(t);
    out.push(item);
  }
  return out;
}

async function extractLiveArticles() {
  loadEnvLocal();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local");
  }

  const supabase = createClient(url, key);
  const { data: rows } = await supabase
    .from("articles")
    .select("*")
    .order("published_at", { ascending: false })
    .limit(200);

  if (rows && rows.length > 0) {
    return deduplicate(
      rows.map((r) => ({
        id: String(r.id),
        title: r.title,
        description: r.description || r.summary || r.title,
        publishedAt: r.published_at || r.created_at || new Date().toISOString(),
        sourceName: r.source_name || "Supabase Feed",
        categoryName: r.category_name || r.category || "Cybersecurity",
        severity: r.severity || "brief",
        originalUrl: r.original_url || r.url || "",
      }))
    );
  }

  const { data: sources } = await supabase
    .from("sources")
    .select("name, feed_url, source_type")
    .eq("is_active", true);

  if (!sources || sources.length === 0) return [];

  const collected = [];
  for (const src of sources) {
    if (!src.feed_url) continue;
    try {
      const res = await fetch(src.feed_url);
      if (!res.ok) continue;
      const xml = await res.text();
      const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || [];
      for (const b of blocks.slice(0, 8)) {
        const title = extractTag(b, "title");
        const link = extractTag(b, "link");
        if (!title || !link) continue;
        const desc = extractTag(b, "description") || `Reported by ${src.name}.`;
        const pub = extractTag(b, "pubDate");
        collected.push({
          id: link,
          title,
          description: desc,
          publishedAt: pub ? new Date(pub).toISOString() : new Date().toISOString(),
          sourceName: src.name,
          categoryName: src.source_type === "government" ? "Government Advisories" : "Cybersecurity",
          severity: "brief",
          originalUrl: link,
        });
      }
    } catch {
      // skip unreachable feed
    }
  }

  return deduplicate(collected);
}

async function main() {
  const articles = await extractLiveArticles();
  if (articles.length === 0) {
    throw new Error("No live articles found in Supabase to render.");
  }

  const topArticles = articles.slice(0, 5).map((a) => ({
    id: a.id,
    title: a.title,
    description: a.description,
    publishedAt: a.publishedAt,
    sourceName: a.sourceName,
    categoryName: a.categoryName,
    severity: a.severity,
  }));

  console.log(`Extracted ${articles.length} unique live articles. Rendering top ${topArticles.length}...`);

  const entryPoint = path.resolve(process.cwd(), "src/remotion/index.ts");
  const bundleLocation = await bundle({ entryPoint });

  const inputProps = {
    articles: topArticles,
    editionTitle: "Daily Cybersecurity Intelligence Briefing",
    generatedAt: topArticles[0].publishedAt,
  };

  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: "DailyIntelBriefing",
    inputProps,
  });

  const outDir = path.resolve(process.cwd(), "out");
  fs.mkdirSync(outDir, { recursive: true });
  const outputLocation = path.join(outDir, "daily-briefing.mp4");

  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: "h264",
    outputLocation,
    inputProps,
  });

  console.log(`Rendered video successfully: ${outputLocation}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
