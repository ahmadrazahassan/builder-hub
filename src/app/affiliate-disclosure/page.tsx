import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Affiliate disclosure",
  description:
    "How Builder Review Hub uses affiliate links, and our promise that they never influence our ratings or recommendations.",
  alternates: { canonical: "/affiliate-disclosure" },
};

export default function AffiliateDisclosurePage() {
  return (
    <>
      <PageHero
        eyebrow="Disclosure"
        title="Affiliate disclosure"
        lead="Plain English, in line with FTC guidance: here's exactly how this site makes money."
      />

      <Section size="md">
        <div className="prose-desk mx-auto max-w-3xl">
          <p>
            Builder Review Hub is reader-supported. Some of the links on this
            site are <strong>affiliate links</strong>. If you click one and then
            sign up for or buy a product, we may receive a commission.
          </p>

          <h2>It costs you nothing extra</h2>
          <p>
            Affiliate commissions are paid by the company, not by you. You pay
            the same price you would if you&rsquo;d gone to the product&rsquo;s
            website directly — using our links simply helps support the work
            that goes into testing and writing these reviews.
          </p>

          <h2>It never changes our opinion</h2>
          <p>
            This is the important part. Whether or not a company has an affiliate
            program has <strong>no influence</strong> on our ratings, rankings or
            recommendations. We rate tools on merit from hands-on testing, and
            we&rsquo;ll happily recommend a product we earn nothing from — or
            point out the flaws in one we do.
          </p>

          <h2>How to spot affiliate links</h2>
          <p>
            Outbound links to products that may earn us a commission carry a
            small <span className="font-mono text-xs uppercase tracking-wider text-muted">affiliate</span>{" "}
            tag near their first use on a page, open in a new tab, and use{" "}
            <code>rel=&quot;sponsored nofollow&quot;</code>. Pages that contain
            affiliate links also show a short disclosure near the top.
          </p>

          <h2>No fake reviews</h2>
          <p>
            We don&rsquo;t publish fabricated testimonials, invented user counts
            or fake ratings. Editorial scores are our own opinion, clearly
            presented as such. You can read more about our process on the{" "}
            <Link href="/about">about page</Link>.
          </p>

          <h2>Questions</h2>
          <p>
            If anything here is unclear, email{" "}
            <a href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
            . 
          </p>
        </div>
      </Section>
    </>
  );
}
