import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { reviewSlugs } from "@/content/reviews/_registry";
import { comparisonSlugs } from "@/content/compare/_registry";
import { guideSlugs } from "@/content/guides/_registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPaths = [
    "/",
    "/reviews",
    "/compare",
    "/best-ai-app-builders",
    "/guides",
    "/about",
    "/contact",
    "/affiliate-disclosure",
    "/privacy",
  ];
  const reviewPaths = reviewSlugs.map((s) => `/reviews/${s}`);
  const comparePaths = comparisonSlugs.map((s) => `/compare/${s}`);
  const guidePaths = guideSlugs.map((s) => `/guides/${s}`);

  const priorityFor = (path: string) => {
    if (path === "/") return 1;
    if (path.startsWith("/reviews/")) return 0.9;
    if (path.startsWith("/compare/") || path === "/best-ai-app-builders") {
      return 0.8;
    }
    return 0.7;
  };

  return [...staticPaths, ...reviewPaths, ...comparePaths, ...guidePaths].map(
    (path) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: "weekly",
      priority: priorityFor(path),
    }),
  );
}
