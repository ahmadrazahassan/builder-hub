import type { Tool } from "@/content/tools";
import { ToolLogo } from "./ToolLogo";
import { Stars } from "./Stars";
import { CTAButton } from "./CTAButton";
import { AffiliateLink } from "./AffiliateLink";

const CATEGORY_LABEL: Record<Tool["category"], string> = {
  "ai-app-builder": "AI app builder",
  "ai-web-builder": "AI website builder",
  "ai-coding": "AI coding",
};

/**
 * Clean, Framer-style ranked card for the home shortlist — large bare logo,
 * rank, rating, best-for and a glossy review button. Generous rounding and a
 * lift-on-hover, without the spec-sheet rule grid.
 */
export function ShortlistCard({
  tool,
  rank,
  badge,
}: {
  tool: Tool;
  rank: number;
  badge?: string;
}) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-hairline bg-paper p-6 transition duration-300 ease-desk hover:-translate-y-1 hover:border-muted/30 hover:shadow-xl sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <ToolLogo tool={tool} size={56} alt="" />
        <span className="font-mono text-xs font-medium tabular-nums text-muted/60">
          #{String(rank).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
          {tool.name}
        </h3>
        {badge ? (
          <span className="rounded-full bg-signal/10 px-2 py-0.5 font-mono text-[0.58rem] font-semibold uppercase tracking-wider text-signal">
            {badge}
          </span>
        ) : null}
      </div>
      <p className="eyebrow mt-1.5">{CATEGORY_LABEL[tool.category]}</p>

      <div className="mt-4 flex items-center gap-2">
        <Stars rating={tool.rating} />
        <span className="font-mono text-sm font-medium tabular-nums text-ink">
          {tool.rating.toFixed(1)}
          <span className="text-muted"> / 5</span>
        </span>
      </div>

      <p className="mt-3 grow text-[0.95rem] leading-relaxed text-muted">
        {tool.bestFor}
      </p>

      <div className="mt-5 flex items-baseline justify-between gap-2 border-t border-hairline pt-4">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
          Pricing from
        </span>
        <span className="font-display text-lg font-semibold tracking-tight text-ink">
          {tool.pricingFrom}
        </span>
      </div>

      {/* Outbound CTA first (the primary action), on-site review below it. */}
      <div className="mt-5 flex flex-col gap-2">
        <AffiliateLink
          tool={tool.slug}
          variant="button"
          block
          className="btn-sm"
        >
          Try {tool.name}
        </AffiliateLink>
        <CTAButton
          href={`/reviews/${tool.slug}`}
          variant="secondary"
          className="btn-sm w-full"
        >
          Read the {tool.name} review
        </CTAButton>
      </div>
    </article>
  );
}
