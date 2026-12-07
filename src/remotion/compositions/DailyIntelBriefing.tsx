import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { BriefingVideoArticle, DailyIntelBriefingProps } from "../types";

export const INTRO_FRAMES = 90;
export const SLIDE_FRAMES = 180;
export const OUTRO_FRAMES = 90;

export function getDailyBriefingDuration(articleCount: number): number {
  const count = Math.max(1, Math.min(articleCount, 6));
  return INTRO_FRAMES + count * SLIDE_FRAMES + OUTRO_FRAMES;
}

const SEVERITY_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  critical: {
    bg: "rgba(239, 68, 68, 0.14)",
    border: "rgba(239, 68, 68, 0.45)",
    text: "#fca5a5",
  },
  high: {
    bg: "rgba(245, 158, 11, 0.14)",
    border: "rgba(245, 158, 11, 0.45)",
    text: "#fcd34d",
  },
  advisory: {
    bg: "rgba(56, 189, 248, 0.14)",
    border: "rgba(56, 189, 248, 0.45)",
    text: "#7dd3fc",
  },
  brief: {
    bg: "rgba(100, 116, 139, 0.18)",
    border: "rgba(148, 163, 184, 0.35)",
    text: "#cbd5e1",
  },
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Live Dispatch";
  const ist = new Date(d.getTime() + 330 * 60 * 1000);
  return `${ist.getUTCDate()} ${MONTHS[ist.getUTCMonth()]} ${ist.getUTCFullYear()}`;
}

const IntroSlate: React.FC<{
  editionTitle: string;
  generatedAt: string;
  count: number;
}> = ({ editionTitle, generatedAt, count }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const opacity = interpolate(frame, [0, 20, 75, 90], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 20% 20%, #13213c 0%, #090d16 65%, #05080f 100%)",
        justifyContent: "center",
        alignItems: "center",
        padding: 96,
        opacity,
      }}
    >
      <div
        style={{
          transform: `scale(${interpolate(titleScale, [0, 1], [0.94, 1])})`,
          textAlign: "center",
          maxWidth: 1200,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "8px 20px",
            borderRadius: 6,
            border: "1px solid rgba(59, 130, 246, 0.45)",
            backgroundColor: "rgba(59, 130, 246, 0.12)",
            color: "#60a5fa",
            fontFamily: "monospace",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            marginBottom: 28,
          }}
        >
          INDIA SECURITY INTELLIGENCE • LIVE BRIEFING
        </div>

        <h1
          style={{
            color: "#f8fafc",
            fontFamily: "Georgia, serif",
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.12,
            margin: 0,
          }}
        >
          {editionTitle}
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontFamily: "system-ui, sans-serif",
            fontSize: 30,
            marginTop: 28,
          }}
        >
          {count} Verified Dispatches • {formatDate(generatedAt)}
        </p>
      </div>
    </AbsoluteFill>
  );
};

const ArticleSlide: React.FC<{
  article: BriefingVideoArticle;
  index: number;
  total: number;
}> = ({ article, index, total }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 110 },
  });
  const fadeOut = interpolate(
    frame,
    [SLIDE_FRAMES - 18, SLIDE_FRAMES],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const sev = SEVERITY_COLORS[article.severity || "brief"] || SEVERITY_COLORS.brief;
  const progressWidth = interpolate(frame, [0, SLIDE_FRAMES], [0, 100], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(145deg, #0b1120 0%, #090d16 60%, #060911 100%)",
        padding: "76px 96px 110px",
        justifyContent: "space-between",
        opacity: fadeOut,
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(148, 163, 184, 0.16)",
          paddingBottom: 22,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span
            style={{
              color: "#60a5fa",
              fontFamily: "monospace",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            {article.categoryName}
          </span>
          <span
            style={{
              padding: "6px 14px",
              borderRadius: 4,
              backgroundColor: sev.bg,
              border: `1px solid ${sev.border}`,
              color: sev.text,
              fontFamily: "monospace",
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {(article.severity || "brief").toUpperCase()}
          </span>
        </div>

        <span
          style={{
            color: "#94a3b8",
            fontFamily: "monospace",
            fontSize: 20,
            letterSpacing: 2,
          }}
        >
          DISPATCH {index + 1} / {total}
        </span>
      </div>

      {/* Main Content */}
      <div
        style={{
          transform: `translateY(${interpolate(enter, [0, 1], [28, 0])}px)`,
          opacity: enter,
          maxWidth: 1580,
        }}
      >
        <h2
          style={{
            color: "#f8fafc",
            fontFamily: "Georgia, serif",
            fontSize: 64,
            fontWeight: 600,
            lineHeight: 1.18,
            margin: 0,
          }}
        >
          {article.title}
        </h2>

        <p
          style={{
            color: "#cbd5e1",
            fontFamily: "system-ui, sans-serif",
            fontSize: 32,
            lineHeight: 1.48,
            marginTop: 32,
            maxWidth: 1460,
          }}
        >
          {article.description.slice(0, 260)}
          {article.description.length > 260 ? "…" : ""}
        </p>
      </div>

      {/* Footer Attribution & Progress */}
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#94a3b8",
            fontFamily: "monospace",
            fontSize: 22,
            marginBottom: 18,
          }}
        >
          <span>SOURCE: {article.sourceName.toUpperCase()}</span>
          <span>PUBLISHED: {formatDate(article.publishedAt).toUpperCase()}</span>
        </div>
        <div
          style={{
            height: 4,
            width: "100%",
            backgroundColor: "rgba(148, 163, 184, 0.16)",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progressWidth}%`,
              backgroundColor: "#3b82f6",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const OutroSlate: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060911",
        justifyContent: "center",
        alignItems: "center",
        padding: 96,
        opacity,
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 1000 }}>
        <div
          style={{
            color: "#60a5fa",
            fontFamily: "monospace",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            marginBottom: 20,
          }}
        >
          INDIA SECURITY INTELLIGENCE
        </div>
        <h2
          style={{
            color: "#f1f5f9",
            fontFamily: "Georgia, serif",
            fontSize: 52,
            fontWeight: 600,
            margin: 0,
          }}
        >
          Verify all indicators against primary advisories.
        </h2>
        <p
          style={{
            color: "#64748b",
            fontFamily: "monospace",
            fontSize: 22,
            marginTop: 24,
          }}
        >
          Cybersecurity • BFSI • Blockchain • CERT-In • Threat Research
        </p>
      </div>
    </AbsoluteFill>
  );
};

export const DailyIntelBriefing: React.FC<DailyIntelBriefingProps> = ({
  articles,
  editionTitle,
  generatedAt,
}) => {
  const slides = articles.slice(0, 6);

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <Sequence from={0} durationInFrames={INTRO_FRAMES}>
        <IntroSlate
          editionTitle={editionTitle}
          generatedAt={generatedAt}
          count={slides.length}
        />
      </Sequence>

      {slides.map((article, index) => (
        <Sequence
          key={article.id}
          from={INTRO_FRAMES + index * SLIDE_FRAMES}
          durationInFrames={SLIDE_FRAMES}
        >
          <ArticleSlide
            article={article}
            index={index}
            total={slides.length}
          />
        </Sequence>
      ))}

      <Sequence
        from={INTRO_FRAMES + Math.max(1, slides.length) * SLIDE_FRAMES}
        durationInFrames={OUTRO_FRAMES}
      >
        <OutroSlate />
      </Sequence>
    </AbsoluteFill>
  );
};
