import type { PricingTier } from "@/content/reviews/_registry";
import { formatMonthYear } from "@/lib/format";
import { AffiliateLink } from "./AffiliateLink";
import { cn } from "@/lib/cn";

/** Split a trailing "/mo" or "/month" off the price so we can render it small,
 *  the way the big-number-plus-suffix treatment reads in modern pricing UIs. */
function splitPrice(price: string): { amount: string; suffix: string | null } {
  const match = price.match(/^(.*?)\s*\/\s*mo(?:nth)?\s*$/i);
  if (match) return { amount: match[1].trim(), suffix: "/month" };
  return { amount: price, suffix: null };
}

export function PricingTiers({
  tiers,
  updated,
  toolName,
  toolSlug,
}: {
  tiers: PricingTier[];
  updated: string;
  toolName: string;
  toolSlug: string;
}) {
  // Spotlight the second tier when there are three or more — it's almost always
  // the "what most people actually need" plan, like the middle card in a
  // classic three-up pricing grid.
  const featuredIndex = tiers.length >= 3 ? 1 : -1;

  return (
    <div>
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(15rem,1fr))]">
        {tiers.map((tier, index) => {
          const featured = index === featuredIndex;
          const { amount, suffix } = splitPrice(tier.price);

          return (
            <div
              key={tier.name}
              className={cn(
                "flex flex-col rounded-2xl p-5 transition",
                featured
                  ? "bg-mist ring-1 ring-ink/10 shadow-[0_18px_44px_-24px_rgba(20,17,15,0.4)]"
                  : "border border-hairline bg-paper",
              )}
            >
              {/* Header block — name + oversized price */}
              <div
                className={cn(
                  "rounded-xl px-4 py-4",
                  featured ? "bg-paper/70" : "bg-mist/50",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted">
                    {tier.name}
                  </h3>
                  {featured && (
                    <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[0.6rem] font-medium uppercase tracking-wider text-paper">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-display text-3xl font-semibold tracking-tight tabular-nums text-ink">
                    {amount}
                  </span>
                  {suffix && (
                    <span className="text-sm font-medium text-muted">
                      {suffix}
                    </span>
                  )}
                </p>
              </div>

              {/* What's included */}
              <div className="mt-5 flex-1">
                <h4 className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-muted">
                  What&rsquo;s included
                </h4>
                <p className="mt-3 border-t border-dashed border-hairline pt-3 text-[0.92rem] leading-relaxed text-ink/80">
                  {tier.unlocks}
                </p>
              </div>

              {/* Glossy CTA — outbound to the tool (affiliate, disclosed) */}
              <AffiliateLink
                tool={toolSlug}
                variant={featured ? "button" : "secondary"}
                block
                className="mt-6 btn-sm justify-center"
              >
                {tier.price.toLowerCase().includes("custom") ||
                amount.toLowerCase() === "custom"
                  ? "Contact sales"
                  : `Get ${tier.name}`}
              </AffiliateLink>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-muted">
        Pricing summarised as of {formatMonthYear(updated)}. {toolName}&rsquo;s
        plans change often — confirm the latest on their site before you buy.
      </p>
    </div>
  );
}
