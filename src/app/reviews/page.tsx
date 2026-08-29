import type { Metadata } from "next";
import { toolsByRating } from "@/content/tools";
import { Section } from "@/components/Section";
import { Pill } from "@/components/Pill";
import { VerdictCard } from "@/components/VerdictCard";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { itemListJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "AI builder reviews",
  description:
    "Hands-on, independent reviews of the leading AI app and web builders — Lovable, Bolt, v0, Framer, Cursor, Replit and more. Editorial ratings, pricing, pros and cons.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsIndexPage() {
  return (
    <>
      <JsonLd
        data={itemListJsonLd(
          toolsByRating.map((t) => ({
            name: `${t.name} review`,
            path: `/reviews/${t.slug}`,
          })),
          "AI builder reviews",
        )}
      />

      <section className="hero-aura">
        <div className="shell flex flex-col items-center pb-10 pt-16 text-center sm:pt-20">
          <Pill dot>Reviews</Pill>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold tracking-tight text-ink text-balance sm:text-5xl">
            Every AI builder, tested and rated
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            We build a real project in each tool, then score it on output
            quality, pricing, learning curve and lock-in. Here&rsquo;s where each
            one lands.
          </p>
        </div>
      </section>

      <Section size="md">
        <div className="grid gap-6 sm:grid-cols-2">
          {toolsByRating.map((tool, i) => (
            <Reveal key={tool.slug} delay={i * 0.06}>
              <VerdictCard tool={tool} headingLevel={2} className="h-full" />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
