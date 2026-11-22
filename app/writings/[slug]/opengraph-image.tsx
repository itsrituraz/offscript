import { ImageResponse } from "next/og";
import { getPosts } from "@/lib/posts";
import { fmt } from "@/lib/site";

export const runtime = "nodejs";
export const alt = "Article preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);

  const title = post?.title ?? "offscript essay";
  const subtitle = post?.subtitle ?? "A personal journal by Ritu";
  const topic = post?.topic ?? "Writings";
  const dateStr = post ? fmt(post.date) : "2026";
  const minutes = post?.minutes ?? 3;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          backgroundColor: "#121413",
          backgroundImage: "radial-gradient(circle at 90% 10%, rgba(31, 92, 70, 0.3) 0%, transparent 45%)",
          color: "#ECEBE4",
          fontFamily: "serif",
          boxSizing: "border-box",
          border: "12px solid #1c201e",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                backgroundColor: "#1F5C46",
                color: "#E6EE5A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              o
            </div>
            <span style={{ fontSize: 24, letterSpacing: "-0.03em", fontWeight: 600 }}>offscript.</span>
          </div>

          <div
            style={{
              padding: "6px 16px",
              borderRadius: "999px",
              backgroundColor: "rgba(143, 211, 168, 0.12)",
              border: "1px solid rgba(143, 211, 168, 0.35)",
              color: "#8FD3A8",
              fontFamily: "sans-serif",
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {topic}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <h1
            style={{
              fontSize: title.length > 40 ? 56 : 66,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              margin: 0,
              fontWeight: 700,
              color: "#FFFFFF",
              maxHeight: "220px",
              overflow: "hidden",
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              style={{
                fontSize: 24,
                lineHeight: 1.4,
                color: "#908F86",
                margin: 0,
                maxWidth: "920px",
                fontFamily: "sans-serif",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #2A2D2B",
            paddingTop: "24px",
            fontFamily: "sans-serif",
            fontSize: 18,
            color: "#908F86",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ color: "#ECEBE4", fontWeight: 600 }}>Ritu</span>
            <span>•</span>
            <span>{dateStr}</span>
            <span>•</span>
            <span>{minutes} min read</span>
          </div>
          <span style={{ color: "#8FD3A8", fontWeight: 500 }}>offscript.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
