import { ImageResponse } from "next/og";
import { getComparison, comparisonSlugs } from "@/content/compare/_registry";
import { getTool } from "@/content/tools";

export const alt = "AI builder comparison";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return comparisonSlugs.map((slug) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getComparison(slug);
  const nameA = (c && getTool(c.a)?.name) ?? "A";
  const nameB = (c && getTool(c.b)?.name) ?? "B";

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
          Builder Review Hub · Comparison
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 84,
              fontWeight: 700,
              color: "#14110F",
              letterSpacing: -2,
            }}
          >
            {nameA}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 40,
              fontWeight: 700,
              color: "#FF5C35",
              letterSpacing: 2,
            }}
          >
            VS
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              fontWeight: 700,
              color: "#14110F",
              letterSpacing: -2,
            }}
          >
            {nameB}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#6B655E",
          }}
        >
          Spec-by-spec, with a clear pick.
        </div>
      </div>
    ),
    { ...size },
  );
}
