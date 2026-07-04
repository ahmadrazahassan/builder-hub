import type { ReactNode } from "react";
import { resolveAffiliateUrl } from "@/lib/affiliates";
import { cn } from "@/lib/cn";

type AffiliateLinkVariant = "button" | "secondary" | "inline";

type AffiliateLinkProps = {
  /** Tool slug, e.g. "lovable". */
  tool: string;
  children: ReactNode;
  variant?: AffiliateLinkVariant;
  /** Stretch to full width (button variants) — useful in narrow sidebars. */
  block?: boolean;
  className?: string;
};

const VARIANTS: Record<AffiliateLinkVariant, string> = {
  // Affiliate CTAs use the glossy blue (signal) so they read as the primary,
  // outbound action and stay distinct from internal ink CTAs.
  button: "btn btn-signal",
  secondary: "btn btn-secondary",
  inline:
    "font-medium text-signal underline decoration-1 underline-offset-2 hover:decoration-2",
};

/**
 * The single place affiliate CTAs are rendered. It pulls the tracking URL from
 * env (falling back to the marketing URL), always carries rel="sponsored
 * nofollow" and opens in a new tab. Affiliate disclosure is handled at the page
 * level (the Disclosure banner) and sitewide in the footer.
 */
export function AffiliateLink({
  tool,
  children,
  variant = "inline",
  block = false,
  className,
}: AffiliateLinkProps) {
  const { href } = resolveAffiliateUrl(tool);
  const isButton = variant !== "inline";

  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className={cn(VARIANTS[variant], block && "w-full", className)}
    >
      {children}
      {isButton && (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-3.5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 11 11 5M6 5h5v5" />
        </svg>
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
