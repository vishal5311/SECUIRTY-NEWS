import React from "react";
import { Composition } from "remotion";
import {
  DailyIntelBriefing,
  getDailyBriefingDuration,
} from "./compositions/DailyIntelBriefing";
import {
  ArticleShortBrief,
  SHORT_BRIEF_FRAMES,
} from "./compositions/ArticleShortBrief";
import type {
  ArticleShortBriefProps,
  DailyIntelBriefingProps,
} from "./types";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DailyIntelBriefing"
        component={DailyIntelBriefing as unknown as React.ComponentType<Record<string, unknown>>}
        durationInFrames={getDailyBriefingDuration(1)}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          editionTitle: "Daily Cybersecurity Intelligence Briefing",
          generatedAt: new Date().toISOString(),
          articles: [],
        }}
        calculateMetadata={({ props }) => {
          const typed = props as unknown as DailyIntelBriefingProps;
          const count = typed.articles?.length || 1;
          return {
            durationInFrames: getDailyBriefingDuration(count),
          };
        }}
      />

      <Composition
        id="ArticleShortBrief"
        component={ArticleShortBrief as unknown as React.ComponentType<Record<string, unknown>>}
        durationInFrames={SHORT_BRIEF_FRAMES}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={
          {
            article: {
              id: "pending",
              title: "Select a live article via props",
              description: "Pass live Supabase article props at render time.",
              publishedAt: new Date().toISOString(),
              sourceName: "India Security Intelligence",
              categoryName: "Cybersecurity",
              severity: "brief",
            },
          } satisfies ArticleShortBriefProps
        }
      />
    </>
  );
};
