import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#181A1B",
          color: "#E6EE5A",
          fontSize: 110,
          fontWeight: 700,
          fontFamily: "serif",
          borderRadius: "36px",
          border: "4px solid rgba(230, 238, 90, 0.25)",
        }}
      >
        o.
      </div>
    ),
    {
      ...size,
    }
  );
}
