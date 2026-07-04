import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { siteConfig } from "@/lib/site";
import { toolsByRating } from "@/content/tools";
import { comparisonSlugs } from "@/content/compare/_registry";
import { allGuides } from "@/content/guides/_registry";

export const metadata: Metadata = {
  title: "About",
  description:
    "Builder Review Hub makes choosing an AI builder simple — independent, hands-on reviews and comparisons, with a transparent scoring method. Founded by Ahmad Raza.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Hands-on, always",
    body: "We build a real project in every tool before we score it. No verdicts from a landing page or a press release.",
  },
  {
    title: "Honest over hyped",
    body: "We say what's genuinely good and what isn't — even for tools we earn nothing from, and especially for ones we do.",
  },
  {
    title: "Reader-first",
    body: "Editorial verdicts, never sponsored ones. Affiliate links never change a rating or a ranking. Ever.",
  },
  {
    title: "Always current",
    body: "These tools ship weekly. Every review carries a date, and we revisit verdicts as the products change.",
  },
];

const criteria = [
  "Output quality",
  "Flexibility & stack",
  "Pricing & cost control",
  "Learning curve",
  "Ownership & lock-in",
];

const stats = [
  { value: `${toolsByRating.length}`, label: "Builders tested" },
  { value: `${comparisonSlugs.length}`, label: "Comparisons" },
  { value: `${allGuides.length}`, label: "Hands-on guides" },
  { value: "0", label: "Sponsored verdicts" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="We make choosing an AI builder simple"
        lead="There are more AI builders than anyone can keep track of. Our job is to test them honestly so you don't have to."
      />

      {/* Mission */}
      <Section size="md">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Why we exist</p>
          <p className="mt-6 font-display text-[1.6rem] font-medium leading-snug tracking-tight text-ink text-balance sm:text-[2rem]">
            Choosing an AI builder has become genuinely confusing. Every tool
            claims to do everything, and the honest trade-offs are buried under
            marketing. So we test each one on a real project — and tell you,
            plainly, where it fits.
          </p>
        </div>
      </Section>

      {/* Principles */}
      <Section size="lg" bg="mist">
        <SectionHeader
          eyebrow="Principles"
          title="What we stand by"
          description="Four rules that decide everything we publish."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline sm:grid-cols-2">
          {principles.map((p, i) => (
            <div key={p.title} className="bg-paper p-7 sm:p-9">
              <span className="font-display text-3xl font-semibold tabular-nums leading-none text-signal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                {p.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-3xl text-center">
          <p className="eyebrow">How we score</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            {criteria.map((c) => (
              <span
                key={c}
                className="rounded-full border border-hairline bg-paper px-4 py-2 text-sm font-medium text-ink"
              >
                {c}
              </span>
            ))}
          </div>
          <p className="mt-6 text-[0.95rem] leading-relaxed text-muted">
            Ratings are editorial — our considered opinion from hands-on use,
            never an average of anonymous reviews. You won&rsquo;t find invented
            user counts anywhere on this site.
          </p>
        </div>
      </Section>

      {/* Founder */}
      <Section size="md">
        <div className="mx-auto max-w-4xl rounded-3xl border border-hairline bg-paper p-6 sm:p-9">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div
              aria-hidden="true"
              className="grid size-20 shrink-0 place-items-center rounded-2xl bg-ink font-display text-2xl font-semibold text-paper shadow-sm"
            >
              AR
            </div>
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-wider text-signal">
                Behind the reviews
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
                {siteConfig.author}
              </h2>
              <p className="font-mono text-[0.72rem] uppercase tracking-wider text-muted">
                Founder
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                I started Builder Review Hub after watching friends and founders
                lose days trying to pick a tool. I put each builder through a
                real project — the way you&rsquo;d actually use it — and write up
                what really happens: the good, the frustrating, and who each one
                is genuinely for. If a review here saves you a wasted weekend,
                it&rsquo;s done its job.
              </p>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-paper p-5 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-3xl font-semibold tracking-tight text-ink">
                    {s.value}
                  </span>
                  <span className="mt-1 block font-mono text-[0.6rem] uppercase tracking-wider text-muted">
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* CTA */}
      <Section size="md">
        <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-6 rounded-3xl bg-ink p-8 text-paper sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-paper">
              Want a tool reviewed, or spotted a mistake?
            </h2>
            <p className="mt-2 text-paper/60">
              I read everything — reach me at{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-paper underline decoration-paper/40 underline-offset-2 hover:decoration-paper"
              >
                {siteConfig.contactEmail}
              </a>
              .
            </p>
          </div>
          <Link href="/contact" className="btn btn-secondary shrink-0">
            Get in touch
          </Link>
        </div>
      </Section>
    </>
  );
}
