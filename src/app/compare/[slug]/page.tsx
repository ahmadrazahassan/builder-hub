import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireTool } from "@/content/tools";
import {
  comparisonSlugs,
  getComparison,
} from "@/content/compare/_registry";
import { Section } from "@/components/Section";
import { ToolLogo } from "@/components/ToolLogo";
import { VerdictCard } from "@/components/VerdictCard";
import { SpecDiff } from "@/components/SpecDiff";
import { AffiliateLink } from "@/components/AffiliateLink";
import { Disclosure } from "@/components/Disclosure";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRightIcon } from "@/components/icons";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";

export const dynamicParams = false;

export function generateStaticParams() {
  return comparisonSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) return {};
  const a = requireTool(c.a);
  const b = requireTool(c.b);
  const title = `${a.name} vs ${b.name}: which AI builder wins?`;
  const description = `${a.name} vs ${b.name} compared on output quality, stack, pricing, code ownership and learning curve — with a clear pick and the trade-offs that matter.`;
  return {
    title,
    description,
    alternates: { canonical: `/compare/${slug}` },
    openGraph: { title, description, url: `/compare/${slug}`, type: "article" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) notFound();

  const a = requireTool(c.a);
  const b = requireTool(c.b);
  const pick = requireTool(c.pickSlug);
  const other = c.pickSlug === c.a ? b : a;
  const otherSlug = c.pickSlug === c.a ? c.b : c.a;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Compare", path: "/compare" },
          { name: `${a.name} vs ${b.name}`, path: `/compare/${slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(c.faqs)} />

      {/* Hero */}
      <section className="hero-aura">
        <div className="shell flex flex-col items-center pb-10 pt-10 text-center sm:pb-14">
          <div className="w-full max-w-xl text-left">
            <Breadcrumbs
              items={[
                { href: "/", label: "Home" },
                { href: "/compare", label: "Compare" },
                { label: `${a.name} vs ${b.name}` },
              ]}
            />
          </div>
          <div className="mt-8 flex items-center justify-center gap-4 sm:gap-6">
            <ToolLogo tool={a} size={66} alt="" />
            <span className="font-mono text-sm font-medium uppercase tracking-wider text-muted">
              vs
            </span>
            <ToolLogo tool={b} size={66} alt="" />
          </div>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold tracking-tight text-ink text-balance sm:text-5xl">
            {a.name} vs {b.name}
          </h1>
          <p className="measure mt-5 text-lg leading-relaxed text-muted">
            {c.intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <AffiliateLink tool={c.pickSlug} variant="button">
              Try {pick.name} free
            </AffiliateLink>
            <a href="#spec-diff" className="btn btn-secondary">
              See the breakdown
            </a>
          </div>
          <Disclosure className="mx-auto mt-10 max-w-2xl" />
        </div>
      </section>

      {/* Spec diff */}
      <Section size="md" id="spec-diff">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-semibold tracking-tight text-ink">
            Side by side
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted">
            The winning value in each row is highlighted. No tool wins every
            row — that&rsquo;s the point.
          </p>
          <div className="mt-8">
            <SpecDiff a={a} b={b} rows={c.specRows} />
          </div>
        </div>
      </Section>

      {/* Dimension prose */}
      <Section size="md" bg="mist">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Dimension by dimension
          </h2>
          <div className="mt-8 space-y-8">
            {c.dimensions.map((d) => (
              <div
                key={d.heading}
                className="border-l-2 border-hairline pl-5 sm:pl-6"
              >
                <h3 className="font-display text-xl font-semibold text-ink">
                  {d.heading}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Our pick */}
      <Section size="md">
        <div className="mx-auto max-w-4xl rounded-3xl border border-signal/25 bg-signal/[0.04] p-6 sm:p-8">
          <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-wider text-signal">
            Our pick
          </p>
          <div className="mt-5 grid items-start gap-6 lg:grid-cols-[18rem_1fr] lg:gap-8">
            <VerdictCard tool={pick} showCta={false} className="bg-paper" />
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                We&rsquo;d start with {pick.name}
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-ink">
                {c.pickReason}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <AffiliateLink tool={c.pickSlug} variant="button">
                  Try {pick.name} free
                </AffiliateLink>
                <AffiliateLink tool={otherSlug} variant="secondary">
                  Try {other.name} instead
                </AffiliateLink>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section size="md" bg="mist">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
            {a.name} vs {b.name}: FAQ
          </h2>
          <div className="mt-8">
            <Faq items={c.faqs} />
          </div>
        </div>
      </Section>

      {/* Related */}
      <Section size="md">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            Keep reading
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { href: `/reviews/${a.slug}`, label: `${a.name} review` },
              { href: `/reviews/${b.slug}`, label: `${b.name} review` },
              {
                href: "/best-ai-app-builders",
                label: "Best AI app builders, ranked",
              },
              { href: "/compare", label: "All comparisons" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-hairline bg-paper px-4 py-3.5 text-[0.95rem] font-medium text-ink transition hover:border-muted hover:shadow-sm"
                >
                  {l.label}
                  <ArrowRightIcon className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
