import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What data Builder Review Hub does and doesn't collect, how analytics and affiliate cookies work, and how to get in touch.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy policy"
        lead="What we collect, what we don't, and how affiliate links and analytics fit in."
      />

      <Section size="md">
        <div className="prose-desk mx-auto max-w-3xl">
          <p>
            This is a straightforward content site. We aim to collect as little
            as possible. 
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>
              <strong>Analytics.</strong> We use privacy-respecting analytics to
              understand which articles are useful — aggregate data like page
              views and referrers, not personal profiles.
            </li>
            <li>
              <strong>Contact messages.</strong> If you email us or use the{" "}
              <Link href="/contact">contact form</Link>, we receive whatever you
              send so we can reply. We don&rsquo;t use it for anything else.
            </li>
          </ul>

          <h2>Cookies &amp; affiliate links</h2>
          <p>
            When you click an affiliate link, the destination service (or an
            affiliate network such as the one a vendor uses) may set a cookie so
            it can attribute a sign-up or purchase to this site. That process is
            controlled by those third parties under their own privacy policies,
            not ours. See our{" "}
            <Link href="/affiliate-disclosure">affiliate disclosure</Link> for
            how those links work.
          </p>

          <h2>What we don&rsquo;t do</h2>
          <ul>
            <li>We don&rsquo;t sell your personal data.</li>
            <li>We don&rsquo;t require an account to read anything.</li>
            <li>
              We don&rsquo;t run intrusive ad networks that build profiles on
              you.
            </li>
          </ul>

          <h2>Your choices</h2>
          <p>
            You can block cookies in your browser and use tracker-blocking
            extensions; the site will still work. To ask what we hold or to
            request deletion of anything you&rsquo;ve sent us, just email us.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about privacy? Email{" "}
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
