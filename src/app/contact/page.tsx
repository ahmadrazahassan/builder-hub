import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { CheckIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Ahmad Raza at Builder Review Hub — corrections, review requests, comparisons or anything else.",
  alternates: { canonical: "/contact" },
};

const expectations = [
  "A reply from a real person — usually within a few days.",
  "Corrections taken seriously and fixed fast.",
  "Tool suggestions genuinely added to the testing queue.",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        lead="Corrections, suggestions, a tool you'd like reviewed — I read everything."
      />

      <Section size="md">
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Info panel */}
          <div className="flex flex-col gap-6">
            <div className="rounded-3xl bg-ink p-7 text-paper sm:p-8">
              <p className="font-mono text-[0.68rem] uppercase tracking-wider text-signal">
                Email direct
              </p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="mt-3 block break-words font-display text-xl font-semibold text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-paper sm:text-2xl"
              >
                {siteConfig.contactEmail}
              </a>
              <p className="mt-4 text-sm leading-relaxed text-paper/60">
                Written and answered by {siteConfig.author}, who runs Builder
                Review Hub.
              </p>
            </div>

            <div className="rounded-3xl border border-hairline bg-paper p-7 sm:p-8">
              <h2 className="font-display text-lg font-semibold text-ink">
                What to expect
              </h2>
              <ul className="mt-4 space-y-3">
                {expectations.map((x) => (
                  <li
                    key={x}
                    className="flex gap-3 text-[0.95rem] leading-relaxed text-muted"
                  >
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-signal" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-hairline bg-paper p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-ink">
              Send a message
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Pick a topic and tell me what&rsquo;s on your mind.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
