import Link from "next/link";
import { requireTool, toolsByRating } from "@/content/tools";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { Pill } from "@/components/Pill";
import { CTAButton } from "@/components/CTAButton";
import { AffiliateLink } from "@/components/AffiliateLink";
import { LogoMarquee } from "@/components/LogoMarquee";
import { ShortlistCard } from "@/components/ShortlistCard";
import { CompareCard } from "@/components/CompareCard";
import { ToolLogo } from "@/components/ToolLogo";
import { Stars } from "@/components/Stars";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";

/**
 * One winner per category rather than a single sitewide favourite — the field
 * genuinely splits by what you're building, and a review site that funnels
 * every CTA into one product isn't a review site.
 */
const categoryPicks = [
  {
    slug: "lovable",
    eyebrow: "Best AI app builder",
    why: "The most cohesive prompt-to-app experience for a full-stack web app — provided you're happy on its React and Supabase stack.",
  },
  {
    slug: "framer",
    eyebrow: "Best AI website builder",
    why: "Designer-grade marketing sites from a prompt, with genuine pixel control once the AI has done the first pass.",
  },
  {
    slug: "cursor",
    eyebrow: "Best for developers",
    why: "The AI editor most working developers actually live in — agentic edits across a real codebase, with you still holding the wheel.",
  },
];

const comparisons = [
  {
    a: "lovable",
    b: "bolt",
    href: "/compare/lovable-vs-bolt",
    blurb:
      "Full-stack polish versus framework flexibility — which prompt-to-app workflow actually wins for your project.",
  },
  {
    a: "cursor",
    b: "windsurf",
    href: "/compare/cursor-vs-windsurf",
    blurb:
      "The two leading AI code editors, head to head — agent, autocomplete, pricing and feel.",
  },
  {
    a: "framer",
    b: "webflow",
    href: "/compare/framer-vs-webflow",
    blurb:
      "Two routes to a marketing site without code — prompt-and-polish against deep visual control.",
  },
];

const method = [
  {
    title: "We actually build with them",
    body: "Every score comes from shipping a real project in the tool — not from reading a landing page.",
  },
  {
    title: "Transparent scoring",
    body: "Our 0–5 rating is editorial and explained — output quality, pricing, learning curve and lock-in.",
  },
  {
    title: "No fake reviews",
    body: "No invented testimonials, no fabricated user counts — opinions are ours and clearly labelled.",
  },
  {
    title: "Kept current",
    body: "These tools ship weekly. Reviews carry a date and we revisit verdicts as the products change.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={organizationJsonLd()} />

      {/* Hero */}
      <section className="hero-aura relative overflow-hidden">
        <div className="bg-dots absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(42rem_24rem_at_50%_0%,black,transparent)]" />
        <div className="shell flex flex-col items-center pb-16 pt-16 text-center sm:pb-20 sm:pt-24">
          <Reveal>
            <Pill dot>Independent · {toolsByRating.length} builders tested</Pill>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-4xl font-display text-[2.7rem] font-semibold leading-[1.02] tracking-tight text-ink text-balance sm:text-6xl lg:text-7xl">
              Which AI builder should you{" "}
              <span className="text-signal">actually</span> use?
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              We test the tools that turn prompts into real apps — from Lovable
              and Bolt to Framer, Cursor and Windsurf — score them ourselves,
              and tell you exactly where each one fits.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <CTAButton href="/best-ai-app-builders">
                See the rankings
              </CTAButton>
              <CTAButton href="/reviews" variant="secondary">
                Browse all reviews
              </CTAButton>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-7 font-mono text-[0.72rem] uppercase tracking-wider text-muted">
              Scored on output · pricing · learning curve · lock-in
            </p>
          </Reveal>
        </div>
      </section>

      {/* Builders we've reviewed — horizontal marquee */}
      <section className="border-y border-hairline py-12 sm:py-14">
        <p className="shell text-center font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted">
          Builders we&rsquo;ve reviewed
        </p>
        <div className="mt-9">
          <LogoMarquee />
        </div>
      </section>

      {/* Editor's picks — a winner per category, not one tool everywhere */}
      <Section size="lg">
        <Reveal>
          <SectionHeader
            eyebrow="Editor's picks"
            title="The best tool for each kind of build"
            description="There isn't one winner — it depends what you're making. Here's what we'd reach for in each category, and the honest reason why."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {categoryPicks.map((pick, i) => {
            const tool = requireTool(pick.slug);
            return (
              <Reveal key={pick.slug} delay={i * 0.06}>
                <article className="flex h-full flex-col rounded-3xl border border-hairline bg-paper p-6 transition duration-300 ease-desk hover:-translate-y-1 hover:border-muted/30 hover:shadow-xl sm:p-7">
                  <p className="font-mono text-[0.68rem] uppercase tracking-wider text-signal">
                    {pick.eyebrow}
                  </p>
                  <div className="mt-5 flex items-center gap-3.5">
                    <ToolLogo tool={tool} size={52} alt="" />
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                        {tool.name}
                      </h3>
                      <div className="mt-1 flex items-center gap-2">
                        <Stars rating={tool.rating} />
                        <span className="font-mono text-sm font-medium tabular-nums text-ink">
                          {tool.rating.toFixed(1)}
                          <span className="text-muted"> / 5</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-5 grow text-[0.95rem] leading-relaxed text-muted">
                    {pick.why}
                  </p>
                  <div className="mt-6 flex flex-col gap-2">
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
              </Reveal>
            );
          })}
        </div>
        <Reveal>
          <p className="mt-8 text-center text-xs text-muted">
            Some outbound links are affiliate links — we may earn a commission
            at no cost to you, and it never changes a rating.{" "}
            <Link
              href="/affiliate-disclosure"
              className="underline decoration-1 underline-offset-2 hover:text-ink"
            >
              Disclosure
            </Link>
            .
          </p>
        </Reveal>
      </Section>

      {/* The shortlist — Framer-style cards */}
      <Section size="lg" bg="mist">
        <Reveal>
          <SectionHeader
            eyebrow="The shortlist"
            title={`All ${toolsByRating.length} builders, ranked`}
            description="Our editorial ranking from hands-on testing. Open any builder for the full breakdown — features, pricing, pros, cons and who it's really for."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {toolsByRating.map((tool, i) => (
            <Reveal key={tool.slug} delay={Math.min(i * 0.04, 0.3)}>
              <ShortlistCard
                tool={tool}
                rank={i + 1}
                badge={i === 0 ? "Top pick" : undefined}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Head-to-head */}
      <Section size="lg">
        <Reveal>
          <SectionHeader
            eyebrow="Head-to-head"
            title="The match-ups people search for"
            description="Side-by-side spec sheets and a clear bottom line for the comparisons that matter most."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {comparisons.map((c, i) => (
            <Reveal key={c.href} delay={i * 0.06}>
              <CompareCard {...c} className="h-full" />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* How we review — flat numbered grid, no gradients */}
      <Section size="lg" bg="mist">
        <Reveal>
          <SectionHeader
            eyebrow="How we review"
            title="Editorial you can trust"
            description="A review hub is only worth reading if the method is honest. Here's ours."
          />
        </Reveal>
        <div className="mx-auto mt-14 grid max-w-5xl gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline sm:grid-cols-2">
          {method.map((m, i) => (
            <div key={m.title} className="flex gap-5 bg-paper p-7 sm:p-8">
              <span className="font-display text-3xl font-semibold tabular-nums leading-none text-signal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {m.title}
                </h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">
                  {m.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Closing CTA — flat, no gradients */}
      <Section size="md">
        <Reveal>
          <div className="rounded-3xl bg-ink p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <p className="font-mono text-[0.72rem] uppercase tracking-wider text-signal">
                  Ready to build?
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-paper text-balance sm:text-4xl">
                  Find the builder that fits your project
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-paper/65">
                  {toolsByRating.length} tools tested on real projects and
                  scored on output, pricing, learning curve and lock-in. Start
                  with the rankings, or go straight to a head-to-head.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/best-ai-app-builders"
                  className="btn btn-signal w-full"
                >
                  See the rankings
                </Link>
                <CTAButton
                  href="/compare"
                  variant="secondary"
                  className="w-full"
                >
                  Compare two tools
                </CTAButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
