export interface DbSource {
  id: string;
  name?: string | null;
  url?: string | null;
  domain?: string | null;
  type?: string | null;
  created_at?: string | null;
}

export interface DbCategory {
  id: string;
  name?: string | null;
  slug?: string | null;
  description?: string | null;
  created_at?: string | null;
}

export interface DbArticle {
  id: string;
  slug?: string | null;
  title: string;
  description?: string | null;
  summary?: string | null;
  content?: string | null;
  body?: string | null;
  published_at?: string | null;
  created_at?: string | null;
  url?: string | null;
  original_url?: string | null;
  source_url?: string | null;
  image_url?: string | null;
  thumbnail_url?: string | null;
  is_featured?: boolean | null;
  featured?: boolean | null;
  is_breaking?: boolean | null;
  severity?: string | null;
  category_id?: string | null;
  category?: string | null;
  category_name?: string | null;
  category_slug?: string | null;
  source_id?: string | null;
  source_name?: string | null;
  categories?: DbCategory | DbCategory[] | null;
  sources?: DbSource | DbSource[] | null;
}

export interface DbIngestionLog {
  id: string;
  source_id?: string | null;
  status?: string | null;
  articles_fetched?: number | null;
  error_message?: string | null;
  started_at?: string | null;
  completed_at?: string | null;
}

export type ArticleSeverity = "critical" | "high" | "advisory" | "brief";

export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  content?: string;
  publishedAt: string;
  sourceName: string;
  sourceUrl?: string;
  categorySlug: string;
  categoryName: string;
  originalUrl: string;
  isFeatured: boolean;
  isBreaking?: boolean;
  severity?: ArticleSeverity;
  imageUrl?: string;
  readTimeMinutes: number;
  isSample?: boolean;
}

export interface CategoryInfo {
  slug: string;
  name: string;
  description: string;
  accentLabel?: string;
}

export interface ArticlesResult {
  articles: Article[];
  source: "live" | "fallback";
  status: "ok" | "empty" | "error";
  errorMessage?: string;
}
