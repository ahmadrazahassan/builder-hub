import type { MDXComponents } from "mdx/types";
import { AffiliateLink } from "@/components/AffiliateLink";
import { Callout } from "@/components/Callout";
import { Figure } from "@/components/Figure";

/**
 * Custom components made available inside every MDX review/guide body.
 * Element styling (h2, p, ul, table…) is handled by the `.prose-desk` wrapper
 * in globals.css, so only genuine components live here.
 */
export const mdxScope: MDXComponents = {
  AffiliateLink,
  Callout,
  Figure,
};
