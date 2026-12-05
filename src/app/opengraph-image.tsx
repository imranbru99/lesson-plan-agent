import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f6f3ea",
          color: "#1a2b22",
          display: "flex",
          borderLeft: "48px solid #1f6b45",
          padding: "72px",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#8a6a2f" }}>PLAN CARD</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, lineHeight: 1.05 }}>Lesson cards with a filed week count</div>
          <div style={{ fontSize: 28, marginTop: 16 }}>Complete when the objective is written and the minutes are above zero.</div>
        </div>
      </div>
    ),
    size,
  );
}
