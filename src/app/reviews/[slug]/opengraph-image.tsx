import { ImageResponse } from "next/og";
import { getTool } from "@/content/tools";
import { reviewSlugs } from "@/content/reviews/_registry";

export const alt = "AI builder review";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return reviewSlugs.map((slug) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getTool(slug);
  const name = tool?.name ?? "AI builder";
  const rating = tool?.rating ?? 0;
  const pricing = tool?.pricingFrom ?? "";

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
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 4,
            color: "#6B655E",
            textTransform: "uppercase",
          }}
        >
          Builder Review Hub · Review
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 88,
              fontWeight: 700,
              color: "#14110F",
              letterSpacing: -2,
            }}
          >
            {name} review
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: "#14110F",
                color: "#FBFAF7",
                padding: "10px 22px",
                borderRadius: 999,
                fontSize: 34,
                fontWeight: 700,
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 16,
                  height: 16,
                  borderRadius: 8,
                  backgroundColor: "#FF5C35",
                }}
              />
              {rating.toFixed(1)} / 5
            </div>
            {pricing ? (
              <div style={{ display: "flex", fontSize: 30, color: "#6B655E" }}>
                {pricing}
              </div>
            ) : null}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: 64,
            height: 8,
            borderRadius: 4,
            backgroundColor: "#2F6BFF",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
