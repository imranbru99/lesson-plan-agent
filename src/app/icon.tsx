import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f6f3ea",
          borderLeft: "8px solid #1f6b45",
          display: "flex",
        }}
      />
    ),
    size,
  );
}
