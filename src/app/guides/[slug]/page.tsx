import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireTool } from "@/content/tools";
import {
  getGuideMeta,
  guideBodies,
  guideSlugs,
} from "@/content/guides/_registry";
import { Section } from "@/components/Section";
import { AffiliateLink } from "@/components/AffiliateLink";
import { Disclosure } from "@/components/Disclosure";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ToolLogo } from "@/components/ToolLogo";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRightIcon } from "@/components/icons";
import { formatDate } from "@/lib/format";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const dynamicParams = false;

export function generateStaticParams() {
  return guideSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = getGuideMeta(slug);
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/guides/${slug}` },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `/guides/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getGuideMeta(slug);
  if (!meta) notFound();

  const tool = requireTool(meta.toolSlug);
  const { default: Body } = await guideBodies[slug]();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: meta.title, path: `/guides/${slug}` },
        ])}
      />

      <section className="hero-aura">
        <div className="shell pb-10 pt-10">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/guides", label: "Guides" },
              { label: meta.title },
            ]}
          />
          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="eyebrow">Guide</p>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink text-balance sm:text-5xl">
              {meta.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              {meta.summary}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-wider text-muted">
              <span>{meta.level}</span>
              <span aria-hidden="true" className="text-hairline">
                ·
              </span>
              <span>{meta.estTime}</span>
              <span aria-hidden="true" className="text-hairline">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                Uses
                <ToolLogo tool={tool} size={20} alt="" className="rounded-md p-0.5" />
                {tool.name}
              </span>
            </div>
            <p className="mt-3 font-mono text-xs text-muted">
              Updated {formatDate(meta.updated)}
            </p>
            <div className="mt-7 flex justify-center">
              <AffiliateLink tool={meta.toolSlug} variant="button">
                Build this with {tool.name}
              </AffiliateLink>
            </div>
          </div>
          <Disclosure className="mx-auto mt-10 max-w-2xl" />
        </div>
      </section>

      <Section size="md">
        <article className="prose-desk mx-auto max-w-3xl">
          <Body />
        </article>

        <div className="mx-auto mt-14 max-w-3xl">
          <div className="rounded-2xl border border-hairline bg-mist p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-ink">
              Keep going
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              <li>
                <Link
                  href={`/reviews/${tool.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-hairline bg-paper px-4 py-3.5 text-[0.95rem] font-medium text-ink transition hover:border-muted hover:shadow-sm"
                >
                  Read the {tool.name} review
                  <ArrowRightIcon className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/guides"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-hairline bg-paper px-4 py-3.5 text-[0.95rem] font-medium text-ink transition hover:border-muted hover:shadow-sm"
                >
                  More guides
                  <ArrowRightIcon className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
