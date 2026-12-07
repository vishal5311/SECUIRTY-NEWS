export interface BriefingVideoArticle {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  sourceName: string;
  categoryName: string;
  severity?: "critical" | "high" | "advisory" | "brief";
}

export interface DailyIntelBriefingProps {
  articles: BriefingVideoArticle[];
  editionTitle: string;
  generatedAt: string;
}

export interface ArticleShortBriefProps {
  article: BriefingVideoArticle;
}
