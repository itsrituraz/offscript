import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "offscript — A Personal Journal by Ritu";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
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
          backgroundImage: "radial-gradient(circle at 10% 20%, rgba(31, 92, 70, 0.25) 0%, transparent 40%)",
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
                width: 38,
                height: 38,
                borderRadius: 8,
                backgroundColor: "#1F5C46",
                color: "#E6EE5A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              o
            </div>
            <span style={{ fontSize: 26, letterSpacing: "-0.03em", fontWeight: 600 }}>offscript.</span>
          </div>
          <span
            style={{
              fontSize: 15,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "#8FD3A8",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            A Personal Journal
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <h1
            style={{
              fontSize: 68,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              margin: 0,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            Documenting the journey, one essay at a time.
          </h1>
          <p
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: "#908F86",
              margin: 0,
              maxWidth: "850px",
              fontFamily: "sans-serif",
            }}
          >
            Reflections on life, technology, AI, the stock market, and building software.
          </p>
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
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ color: "#ECEBE4", fontWeight: 600 }}>Ritu</span>
            <span>•</span>
            <span>Third-Year IT @ TMSL, Kolkata</span>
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
