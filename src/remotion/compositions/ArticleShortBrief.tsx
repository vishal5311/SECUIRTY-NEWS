import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { ArticleShortBriefProps } from "../types";

export const SHORT_BRIEF_FRAMES = 300; // 10s at 30fps

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Live Dispatch";
  const ist = new Date(d.getTime() + 330 * 60 * 1000);
  return `${ist.getUTCDate()} ${MONTHS[ist.getUTCMonth()]} ${ist.getUTCFullYear()}`;
}

export const ArticleShortBrief: React.FC<ArticleShortBriefProps> = ({
  article,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardRise = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const progress = interpolate(frame, [0, SHORT_BRIEF_FRAMES], [0, 100], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0b1222 0%, #090d16 55%, #05080f 100%)",
        padding: "96px 72px",
        justifyContent: "space-between",
      }}
    >
      {/* Top Masthead */}
      <div
        style={{
          borderBottom: "1px solid rgba(148, 163, 184, 0.2)",
          paddingBottom: 28,
        }}
      >
        <div
          style={{
            color: "#60a5fa",
            fontFamily: "monospace",
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          INDIA SECURITY INTELLIGENCE
        </div>
        <div
          style={{
            color: "#94a3b8",
            fontFamily: "monospace",
            fontSize: 20,
            marginTop: 10,
            textTransform: "uppercase",
          }}
        >
          {article.categoryName} • {(article.severity || "brief").toUpperCase()}
        </div>
      </div>

      {/* Main Dispatch Card */}
      <div
        style={{
          transform: `translateY(${interpolate(cardRise, [0, 1], [40, 0])}px)`,
          opacity: cardRise,
          backgroundColor: "rgba(15, 23, 42, 0.72)",
          border: "1px solid rgba(59, 130, 246, 0.3)",
          borderRadius: 20,
          padding: 52,
        }}
      >
        <h1
          style={{
            color: "#f8fafc",
            fontFamily: "Georgia, serif",
            fontSize: 58,
            fontWeight: 700,
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          {article.title}
        </h1>

        <p
          style={{
            color: "#cbd5e1",
            fontFamily: "system-ui, sans-serif",
            fontSize: 34,
            lineHeight: 1.5,
            marginTop: 34,
          }}
        >
          {article.description.slice(0, 320)}
          {article.description.length > 320 ? "…" : ""}
        </p>
      </div>

      {/* Footer Attribution */}
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#94a3b8",
            fontFamily: "monospace",
            fontSize: 22,
            marginBottom: 22,
          }}
        >
          <span>{article.sourceName.toUpperCase()}</span>
          <span>{formatDate(article.publishedAt).toUpperCase()}</span>
        </div>

        <div
          style={{
            height: 6,
            width: "100%",
            backgroundColor: "rgba(148, 163, 184, 0.18)",
            borderRadius: 6,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              backgroundColor: "#3b82f6",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
