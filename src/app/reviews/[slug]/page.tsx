import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTool, requireTool, toolsByRating } from "@/content/tools";
import {
  getReviewMeta,
  reviewBodies,
  reviewSlugs,
} from "@/content/reviews/_registry";
import { comparisons } from "@/content/compare/_registry";
import { Section } from "@/components/Section";
import { ToolLogo } from "@/components/ToolLogo";
import { Stars } from "@/components/Stars";
import { VerdictCard } from "@/components/VerdictCard";
import { AffiliateLink } from "@/components/AffiliateLink";
import { Disclosure } from "@/components/Disclosure";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProsCons } from "@/components/ProsCons";
import { PricingTiers } from "@/components/PricingTiers";
import { BestForGrid } from "@/components/BestForGrid";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRightIcon } from "@/components/icons";
import { formatDate } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd, reviewJsonLd } from "@/lib/jsonld";
import { siteConfig } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return reviewSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  const meta = getReviewMeta(slug);
  if (!tool || !meta) return {};

  const year = new Date(meta.updated).getFullYear();
  const title = `${tool.name} review (${year}): features, pricing & verdict`;
  const description = `Our hands-on ${tool.name} review — what it's great at, where it struggles, pricing, pros and cons, and whether it's the right AI builder for your project.`;
  const path = `/reviews/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "article" },
    twitter: { card: "summary_large_image", title, description },
  };
}

function ArticleSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
      <h2
        id={`${id}-h`}
        className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]"
      >
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

const asideLinks = [
  { href: "#pros-cons", label: "Pros & cons" },
  { href: "#pricing", label: "Pricing" },
  { href: "#best-for", label: "Best for" },
  { href: "#faq", label: "FAQ" },
  { href: "#verdict", label: "Verdict" },
];

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getTool(slug);
  const meta = getReviewMeta(slug);
  if (!tool || !meta) notFound();

  const { default: Body } = await reviewBodies[slug]();

  // Every comparison page that features this tool (either side).
  const compareLinks = Object.values(comparisons)
    .filter((c) => c.a === slug || c.b === slug)
    .map((c) => ({
      href: `/compare/${c.slug}`,
      label: `${requireTool(c.a).name} vs ${requireTool(c.b).name}`,
    }));

  // The strongest alternative in the same category — a genuinely useful next
  // read, rather than pointing every review at the same product.
  const alternative = toolsByRating.find(
    (t) => t.slug !== slug && t.category === tool.category && t.hasReview,
  );

  // Always-valid related links (new tools may not have a comparison page yet).
  const relatedLinks = [
    ...compareLinks,
    ...(alternative
      ? [
          {
            href: `/reviews/${alternative.slug}`,
            label: `Read the ${alternative.name} review`,
          },
        ]
      : []),
    { href: "/best-ai-app-builders", label: "Best AI app builders, ranked" },
  ];

  return (
    <>
      <JsonLd data={reviewJsonLd(tool, meta)} />
      <JsonLd data={faqJsonLd(meta.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
          { name: tool.name, path: `/reviews/${slug}` },
        ])}
      />

      {/* Hero */}
      <section className="hero-aura">
        <div className="shell pb-12 pt-10 sm:pb-16">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/reviews", label: "Reviews" },
              { label: tool.name },
            ]}
          />
          <div className="mt-8 flex flex-col items-center text-center">
            <ToolLogo tool={tool} size={72} alt="" />
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              {tool.name} review
            </h1>
            <p className="mt-3 max-w-xl text-lg text-muted">{tool.tagline}</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm">
              <span className="flex items-center gap-2">
                <Stars rating={tool.rating} />
                <span className="font-mono font-medium tabular-nums text-ink">
                  {tool.rating.toFixed(1)}/5
                </span>
              </span>
              <span aria-hidden="true" className="text-hairline">
                ·
              </span>
              <span className="font-mono text-muted">By {siteConfig.author}</span>
              <span aria-hidden="true" className="text-hairline">
                ·
              </span>
              <span className="font-mono text-muted">
                Updated {formatDate(meta.updated)}
              </span>
            </div>
            <p className="measure mt-6 text-lg leading-relaxed text-ink">
              {meta.tldr}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <AffiliateLink tool={slug} variant="button">
                Try {tool.name} free
              </AffiliateLink>
              <a href="#pricing" className="btn btn-secondary">
                See pricing
              </a>
            </div>
          </div>
          <Disclosure className="mx-auto mt-10 max-w-2xl" />
        </div>
      </section>

      {/* Body */}
      <Section size="md">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
          <article className="min-w-0">
            <div className="prose-desk">
              <Body />
            </div>

            <div className="mt-16 space-y-14">
              <ArticleSection id="pros-cons" title={`${tool.name} pros & cons`}>
                <ProsCons tool={tool} />
              </ArticleSection>

              <ArticleSection id="pricing" title={`${tool.name} pricing`}>
                <PricingTiers
                  tiers={meta.pricingTiers}
                  updated={meta.updated}
                  toolName={tool.name}
                  toolSlug={tool.slug}
                />
              </ArticleSection>

              <ArticleSection
                id="best-for"
                title="Who it's for (and who it isn't)"
              >
                <BestForGrid
                  bestFor={meta.bestFor}
                  notIdealFor={meta.notIdealFor}
                />
              </ArticleSection>

              <ArticleSection id="compare" title={`How ${tool.name} compares`}>
                <p className="text-muted">
                  See how {tool.name} stacks up against the rest of the field —
                  the spec sheets, the trade-offs and where it ranks.
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {relatedLinks.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-hairline bg-paper px-4 py-3.5 text-[0.95rem] font-medium text-ink transition hover:border-muted hover:shadow-sm"
                      >
                        {c.label}
                        <ArrowRightIcon className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </ArticleSection>

              <ArticleSection
                id="faq"
                title={`${tool.name} review: FAQ`}
              >
                <Faq items={meta.faqs} />
              </ArticleSection>

              <ArticleSection id="verdict" title="The verdict">
                <div className="rounded-2xl border border-hairline bg-mist p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Stars rating={tool.rating} className="text-lg" />
                    <span className="font-mono text-2xl font-semibold tabular-nums text-ink">
                      {tool.rating.toFixed(1)}
                      <span className="text-base text-muted"> / 5</span>
                    </span>
                  </div>
                  <p className="mt-4 text-lg leading-relaxed text-ink">
                    {tool.verdict}
                  </p>
                  <p className="mt-3 text-[0.95rem] text-muted">
                    <span className="font-mono text-xs uppercase tracking-wider">
                      Best for
                    </span>{" "}
                    — {tool.bestFor}
                  </p>
                  <div className="mt-6">
                    <AffiliateLink tool={slug} variant="button">
                      Try {tool.name} free
                    </AffiliateLink>
                  </div>
                </div>
              </ArticleSection>
            </div>
          </article>

          {/* Sticky aside */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <VerdictCard tool={tool} showCta={false} headingLevel={2} />
            <div className="mt-4">
              <AffiliateLink tool={slug} variant="button" block>
                Try {tool.name}
              </AffiliateLink>
            </div>
            <nav
              aria-label="On this page"
              className="mt-8 border-t border-hairline pt-6"
            >
              <p className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">
                On this page
              </p>
              <ul className="mt-3 space-y-2">
                {asideLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </Section>
    </>
  );
}
