import { getTool } from "@/content/tools";

/**
 * Affiliate / tracking links resolve in three steps, most specific first:
 *
 *   1. `NEXT_PUBLIC_AFF_*` env var — lets us swap a link per-deployment without
 *      a code change (e.g. testing a new creative or a regional link).
 *   2. `APPROVED_AFFILIATE_URLS` below — the live, approved programme links.
 *   3. The tool's plain marketing URL, so every CTA still works for tools whose
 *      programme we haven't been approved for.
 *
 * Next.js only inlines NEXT_PUBLIC_* vars that are referenced *statically*, so
 * each one is spelled out here rather than looked up dynamically by slug.
 */
const AFFILIATE_URL_OVERRIDES: Record<string, string | undefined> = {
  lovable: process.env.NEXT_PUBLIC_AFF_LOVABLE,
  bolt: process.env.NEXT_PUBLIC_AFF_BOLT,
  v0: process.env.NEXT_PUBLIC_AFF_V0,
  base44: process.env.NEXT_PUBLIC_AFF_BASE44,
  replit: process.env.NEXT_PUBLIC_AFF_REPLIT,
};

/**
 * Programmes we've been approved for. Only add a slug here once the link is
 * live — anything absent falls back to the tool's marketing URL, which keeps
 * the CTA working and (correctly) reports itself as non-affiliate.
 */
const APPROVED_AFFILIATE_URLS: Record<string, string> = {
  // Impact / lovablelabs — approved.
  lovable: "https://lovablelabs.pxf.io/ZVYZAX",
};

export type ResolvedLink = {
  href: string;
  /** True when a real tracking link is configured (so we show the disclosure tag). */
  isAffiliate: boolean;
};

export function resolveAffiliateUrl(slug: string): ResolvedLink {
  const override = AFFILIATE_URL_OVERRIDES[slug];
  if (override && override.trim().length > 0) {
    return { href: override.trim(), isAffiliate: true };
  }

  const approved = APPROVED_AFFILIATE_URLS[slug];
  if (approved) {
    return { href: approved, isAffiliate: true };
  }

  const tool = getTool(slug);
  return { href: tool?.url ?? "#", isAffiliate: false };
}
