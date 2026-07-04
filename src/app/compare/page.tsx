import type { Metadata } from "next";
import { comparisons } from "@/content/compare/_registry";
import { requireTool } from "@/content/tools";
import { Section } from "@/components/Section";
import { PageHero } from "@/components/PageHero";
import { CompareCard } from "@/components/CompareCard";
import { ToolLogo } from "@/components/ToolLogo";
import { CTAButton } from "@/components/CTAButton";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { itemListJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "AI builder comparisons",
  description:
    "Side-by-side comparisons of the leading AI app builders and code editors — spec diffs, dimension-by-dimension prose and a clear pick for each match-up.",
  alternates: { canonical: "/compare" },
};

const list = Object.values(comparisons);

function firstSentence(text: string) {
  const i = text.indexOf(". ");
  return i === -1 ? text : text.slice(0, i + 1);
}

export default function CompareIndexPage() {
  const [featured, ...rest] = list;
  const fa = requireTool(featured.a);
  const fb = requireTool(featured.b);

  return (
    <>
      <JsonLd
        data={itemListJsonLd(
          list.map((c) => ({ name: c.title, path: `/compare/${c.slug}` })),
          "AI builder comparisons",
        )}
      />

      <PageHero
        eyebrow="Compare"
        title="Head-to-head builder comparisons"
        lead="The match-ups people actually search for, each with a scannable spec diff, the trade-offs in plain prose, and a clear bottom line."
      />

      <Section size="md">
        {/* Featured comparison */}
        <Reveal>
          <div className="rounded-[1.75rem] border border-hairline bg-paper p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-wider text-signal">
                  Most read
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  {fa.name} vs {fb.name}
                </h2>
                <p className="mt-3 max-w-xl leading-relaxed text-muted">
                  {firstSentence(featured.intro)}
                </p>
                <div className="mt-6">
                  <CTAButton href={`/compare/${featured.slug}`}>
                    Read the comparison
                  </CTAButton>
                </div>
              </div>
              <div className="flex items-center gap-5 lg:flex-col lg:gap-4">
                <ToolLogo tool={fa} size={76} alt="" />
                <span className="font-mono text-sm font-medium uppercase tracking-wider text-muted">
                  vs
                </span>
                <ToolLogo tool={fb} size={76} alt="" />
              </div>
            </div>
          </div>
        </Reveal>

        {/* The rest */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {rest.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06}>
              <CompareCard
                a={c.a}
                b={c.b}
                href={`/compare/${c.slug}`}
                blurb={firstSentence(c.intro)}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
