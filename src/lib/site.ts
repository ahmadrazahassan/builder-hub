/**
 * Single source of truth for site-wide identity used by metadata, JSON-LD,
 * sitemap, robots and OG images.
 */
export const siteConfig = {
  name: "Ledger Businesses",
  shortName: "Ledger Businesses",
  title: "AI App Builder Reviews & Comparisons — Ledger Businesses",
  description:
    "Independent, hands-on reviews and comparisons of AI app and web builders — Lovable, Bolt, v0, Cursor, Framer, Replit and more, scored from real projects.",
  /**
   * Canonical origin. Defaults to the live domain so a deploy without env
   * config still emits correct canonicals, sitemap and OG URLs; point
   * NEXT_PUBLIC_SITE_URL at http://localhost:3000 when working locally.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ledgerthebusinesses.com"
  ).replace(/\/+$/, ""),
  locale: "en_GB",
  /** The person behind the reviews (author/byline). */
  author: "Ahmad Raza",
  /** Used as the publisher in JSON-LD. */
  publisher: "Ledger Businesses",
  contactEmail: "hello@ledgerthebusinesses.com",
} as const;

export function absoluteUrl(path = ""): string {
  if (!path) return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
