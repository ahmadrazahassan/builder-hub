import { ImageResponse } from "next/og";

export const alt = "Builder Review Hub — independent AI builder reviews";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FBFAF7",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 14,
              backgroundColor: "#2F6BFF",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            {">_"}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              letterSpacing: 4,
              color: "#6B655E",
              textTransform: "uppercase",
            }}
          >
            Builder Review Hub
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 74,
            fontWeight: 700,
            color: "#14110F",
            lineHeight: 1.04,
            letterSpacing: -2,
            maxWidth: 1000,
          }}
        >
          Which AI builder should you actually use?
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontSize: 28,
            color: "#6B655E",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 52,
              height: 6,
              borderRadius: 3,
              backgroundColor: "#FF5C35",
            }}
          />
          Independent, hands-on reviews &amp; comparisons
        </div>
      </div>
    ),
    { ...size },
  );
}
