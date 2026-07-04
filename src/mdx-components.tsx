import type { MDXComponents } from "mdx/types";

/**
 * Maps custom React components into the MDX scope so long-form review and
 * guide bodies can use them inline (e.g. <AffiliateLink>, <VerdictCard>).
 *
 * Element styling (h2, p, ul, table, …) is handled by the `.prose-desk`
 * wrapper in globals.css rather than per-element overrides here — that keeps
 * the typographic system in one place. Custom components are registered in
 * `src/lib/mdx-scope.tsx` and merged below.
 */
import { mdxScope } from "@/lib/mdx-scope";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    ...mdxScope,
  };
}
