import type { Metadata } from "next";
import { toolsByRating } from "@/content/tools";
import { Section } from "@/components/Section";
import { PageHero } from "@/components/PageHero";
import { ToolLogo } from "@/components/ToolLogo";
import { Stars } from "@/components/Stars";
import { AffiliateLink } from "@/components/AffiliateLink";
import { CTAButton } from "@/components/CTAButton";
import { Reveal } from "@/components/Reveal";
import { Disclosure } from "@/components/Disclosure";
import { JsonLd } from "@/components/JsonLd";
import { CheckIcon } from "@/components/icons";
import { itemListJsonLd } from "@/lib/jsonld";

const YEAR = new Date().getFullYear();

export const metadata: Metadata = {
  title: `Best AI app builders (${YEAR})`,
  description:
    "Our ranking of the best AI app builders, based on hands-on testing — Lovable, Bolt, v0, Framer, Cursor and more, scored on output quality, pricing, learning curve and lock-in.",
  alternates: { canonical: "/best-ai-app-builders" },
};

export default function BestBuildersPage() {
  return (
    <>
      <JsonLd
        data={itemListJsonLd(
          toolsByRating.map((t) => ({
            name: t.name,
            path: `/reviews/${t.slug}`,
          })),
          `Best AI app builders ${YEAR}`,
        )}
      />

      <PageHero
        eyebrow="Ranked"
        title={`The best AI app builders in ${YEAR}`}
        lead="A real ranking from hands-on testing — not a sponsored list. Each tool is scored on output quality, pricing, learning curve and how easily you can leave."
      />

      <Section size="md">
        <Disclosure className="mx-auto mb-10 max-w-2xl" />
        <ol className="space-y-6">
          {toolsByRating.map((tool, i) => (
            <Reveal key={tool.slug} delay={i * 0.04}>
              <li>
                <article className="rounded-3xl border border-hairline bg-paper p-6 sm:p-8">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                    <div className="flex items-center gap-4 sm:w-20 sm:flex-col sm:gap-3">
                      <span className="font-display text-4xl font-semibold tabular-nums text-hairline">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <ToolLogo tool={tool} size={56} alt="" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                          {tool.name}
                        </h2>
                        <span className="flex items-center gap-2">
                          <Stars rating={tool.rating} />
                          <span className="font-mono text-sm font-medium tabular-nums text-ink">
                            {tool.rating.toFixed(1)}/5
                          </span>
                        </span>
                      </div>
                      <p className="mt-3 leading-relaxed text-muted">
                        {tool.verdict}
                      </p>

                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {tool.pros.slice(0, 2).map((p) => (
                          <li
                            key={p}
                            className="flex gap-2.5 text-sm leading-relaxed text-ink"
                          >
                            <CheckIcon className="mt-0.5 size-4 shrink-0 text-signal" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <AffiliateLink tool={tool.slug} variant="button">
                          Try {tool.name}
                        </AffiliateLink>
                        <CTAButton
                          href={`/reviews/${tool.slug}`}
                          variant="secondary"
                        >
                          Read the review
                        </CTAButton>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            </Reveal>
          ))}
        </ol>

        <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-hairline bg-mist p-6 text-center">
          <h2 className="font-display text-xl font-semibold text-ink">
            How we rank
          </h2>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
            Rankings come from building a real project in each tool and weighing
            output quality, pricing, learning curve and lock-in. Positions move
            as the products change — this page carries a year for that reason.
          </p>
        </div>
      </Section>
    </>
  );
}
