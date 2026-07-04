/**
 * Single source of truth for site-wide identity used by metadata, JSON-LD,
 * sitemap, robots and OG images.
 */
export const siteConfig = {
  name: "Builder Review Hub",
  shortName: "Builder Review Hub",
  title: "AI Builder Review Hub",
  description:
    "Independent, hands-on reviews and comparisons of AI app and web builders — including an in-depth Lovable review.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/+$/,
    "",
  ),
  locale: "en_US",
  /** The person behind the reviews (author/byline). */
  author: "Ahmad Raza",
  /** Used as the publisher in JSON-LD. */
  publisher: "Builder Review Hub",
  contactEmail: "hello@builderreviewhub.com",
} as const;

export function absoluteUrl(path = ""): string {
  if (!path) return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
