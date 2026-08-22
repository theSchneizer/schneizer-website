import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#070707",
          color: "#efe7d6",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6 }}>OFFICIAL HQ</div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 92,
            lineHeight: 0.85,
            fontWeight: 700,
          }}
        >
          <div style={{ display: "flex" }}>THE</div>
          <div style={{ display: "flex" }}>SCHNEIZER</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#d6ff00" }}>GYM. MEMES. WORLDWIDE.</div>
      </div>
    ),
    size,
  );
}
