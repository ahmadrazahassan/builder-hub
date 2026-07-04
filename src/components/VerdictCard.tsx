import type { ElementType, ReactNode } from "react";
import type { Tool } from "@/content/tools";
import { ToolLogo } from "./ToolLogo";
import { Stars } from "./Stars";
import { CTAButton } from "./CTAButton";
import { cn } from "@/lib/cn";

const CATEGORY_LABEL: Record<Tool["category"], string> = {
  "ai-app-builder": "AI app builder",
  "ai-web-builder": "AI website builder",
  "ai-coding": "AI coding",
};

type VerdictCardProps = {
  tool: Tool;
  /** Rank number for the ranked best-list variant. */
  rank?: number;
  /** Small label, e.g. "Top pick" / "Editor's choice". */
  badge?: string;
  showVerdict?: boolean;
  showCta?: boolean;
  /** Featured styling for the home top pick. */
  emphasis?: boolean;
  /** Heading level for the tool name so card sits correctly in the page outline. */
  headingLevel?: 2 | 3;
  className?: string;
};

function SpecRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[4.75rem_1fr] gap-3 border-t border-hairline py-3">
      <dt className="pt-px font-mono text-[0.66rem] uppercase tracking-wider text-muted">
        {label}
      </dt>
      <dd className="text-[0.95rem] leading-snug text-ink">{children}</dd>
    </div>
  );
}

/**
 * The Build Desk signature: a spec-sheet scorecard for a single tool. Reused as
 * the home top pick (emphasis), in review/compare intros, and ranked on the best
 * list (rank + badge). Semantics: a definition list so the spec rows read as
 * label/value pairs to assistive tech.
 */
export function VerdictCard({
  tool,
  rank,
  badge,
  showVerdict = true,
  showCta = true,
  emphasis = false,
  headingLevel = 3,
  className,
}: VerdictCardProps) {
  const Heading = `h${headingLevel}` as ElementType;

  return (
    <article
      className={cn(
        "relative flex flex-col rounded-xl border bg-paper p-5 transition-shadow sm:p-6",
        emphasis
          ? "border-signal/30 shadow-[0_18px_44px_-26px_rgba(20,17,15,0.4)]"
          : "border-hairline hover:shadow-sm",
        className,
      )}
    >
      {(badge || rank !== undefined) && (
        <div className="mb-4 flex items-center justify-between gap-2">
          {badge ? (
            <span className="inline-flex items-center rounded-full bg-signal/10 px-2.5 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-wider text-signal">
              {badge}
            </span>
          ) : (
            <span aria-hidden="true" />
          )}
          {rank !== undefined && (
            <span className="font-mono text-sm font-medium tabular-nums text-muted">
              #{String(rank).padStart(2, "0")}
            </span>
          )}
        </div>
      )}

      <div className="flex items-center gap-3.5">
        <ToolLogo tool={tool} size={emphasis ? 60 : 50} alt="" />
        <div className="min-w-0">
          <Heading
            className={cn(
              "font-display font-semibold leading-tight text-ink",
              emphasis ? "text-2xl" : "text-lg",
            )}
          >
            {tool.name}
          </Heading>
          <p className="eyebrow mt-1">{CATEGORY_LABEL[tool.category]}</p>
        </div>
      </div>

      <dl className="mt-5">
        <SpecRow label="Rating">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Stars rating={tool.rating} />
            <span className="font-mono text-sm font-medium tabular-nums text-ink">
              {tool.rating.toFixed(1)}
              <span className="text-muted"> / 5</span>
            </span>
          </span>
        </SpecRow>
        <SpecRow label="Best for">{tool.bestFor}</SpecRow>
        <SpecRow label="Pricing">
          <span className="font-mono text-sm font-semibold text-ink">
            {tool.pricingFrom}
          </span>
        </SpecRow>
      </dl>

      {showVerdict && (
        <p className="mt-4 border-t border-hairline pt-4 text-[0.95rem] leading-relaxed text-muted">
          {tool.verdict}
        </p>
      )}

      {showCta && tool.hasReview && (
        <div className="mt-5">
          <CTAButton
            href={`/reviews/${tool.slug}`}
            variant="secondary"
            className="btn-sm w-full"
          >
            Read the {tool.name} review
          </CTAButton>
        </div>
      )}
    </article>
  );
}
