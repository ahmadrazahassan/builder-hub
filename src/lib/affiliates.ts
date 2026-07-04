import { getTool } from "@/content/tools";

/**
 * Affiliate / tracking links live in env vars, never in the repo.
 *
 * Next.js only inlines NEXT_PUBLIC_* vars that are referenced *statically*, so
 * each one is spelled out here rather than looked up dynamically by slug.
 * When a var is missing we fall back to the plain marketing URL, so every CTA
 * works before affiliate approval comes through.
 */
const AFFILIATE_URLS: Record<string, string | undefined> = {
  lovable: process.env.NEXT_PUBLIC_AFF_LOVABLE,
  bolt: process.env.NEXT_PUBLIC_AFF_BOLT,
  v0: process.env.NEXT_PUBLIC_AFF_V0,
  base44: process.env.NEXT_PUBLIC_AFF_BASE44,
  replit: process.env.NEXT_PUBLIC_AFF_REPLIT,
};

export type ResolvedLink = {
  href: string;
  /** True when a real tracking link is configured (so we show the disclosure tag). */
  isAffiliate: boolean;
};

export function resolveAffiliateUrl(slug: string): ResolvedLink {
  const configured = AFFILIATE_URLS[slug];
  if (configured && configured.trim().length > 0) {
    return { href: configured, isAffiliate: true };
  }
  const tool = getTool(slug);
  return { href: tool?.url ?? "#", isAffiliate: false };
}
