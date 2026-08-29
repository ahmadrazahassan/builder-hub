import type { Metadata } from "next";
import Link from "next/link";
import { allGuides } from "@/content/guides/_registry";
import { requireTool } from "@/content/tools";
import { Section } from "@/components/Section";
import { PageHero } from "@/components/PageHero";
import { ToolLogo } from "@/components/ToolLogo";
import { CTAButton } from "@/components/CTAButton";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Guides & tutorials",
  description:
    "Practical, step-by-step guides to building real projects with AI builders — landing pages, portfolios, SaaS MVPs and shipped features, across Lovable, Bolt, v0, Framer and Cursor.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Guides"
        title="Build something real, step by step"
        lead="Hands-on tutorials that take you from a blank prompt to a deployed project — with honest notes on where each tool shines and where it doesn't."
      />

      <Section size="md">
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">
          {allGuides.map((guide, i) => {
            const tool = requireTool(guide.toolSlug);
            return (
              <Reveal key={guide.slug} delay={i * 0.06}>
                <article className="flex h-full flex-col rounded-3xl border border-hairline bg-paper p-7 transition duration-300 ease-desk hover:-translate-y-1 hover:border-muted/30 hover:shadow-xl sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-3xl font-semibold tabular-nums text-hairline">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-hairline px-3 py-1 font-mono text-[0.62rem] uppercase tracking-wider text-muted">
                      {guide.level} · {guide.estTime}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-ink">
                    {guide.title}
                  </h2>
                  <p className="mt-3 grow text-[0.97rem] leading-relaxed text-muted">
                    {guide.summary}
                  </p>

                  <div className="mt-6 flex items-center gap-2.5 border-t border-hairline pt-5">
                    <ToolLogo tool={tool} size={28} alt="" />
                    <span className="font-mono text-xs uppercase tracking-wider text-muted">
                      Built with {tool.name}
                    </span>
                  </div>

                  <div className="mt-5">
                    <CTAButton
                      href={`/guides/${guide.slug}`}
                      variant="secondary"
                      className="w-full"
                    >
                      Read the guide
                    </CTAButton>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Suggest a guide */}
        <div className="mx-auto mt-8 flex max-w-5xl flex-col items-start justify-between gap-5 rounded-3xl bg-ink p-7 text-paper sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-xl font-semibold text-paper">
              Want a guide for a different tool?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-paper/60">
              Tell me what you&rsquo;re trying to build and I&rsquo;ll add it to
              the queue.
            </p>
          </div>
          <Link href="/contact" className="btn btn-secondary shrink-0">
            Suggest a guide
          </Link>
        </div>
      </Section>
    </>
  );
}
