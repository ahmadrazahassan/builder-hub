import Link from "next/link";
import { toolsByRating } from "@/content/tools";
import { Disclosure } from "./Disclosure";
import { Logo } from "./Logo";

const topReviews = toolsByRating.slice(0, 6).map((tool) => ({
  href: `/reviews/${tool.slug}`,
  label: tool.name,
}));

const compareLinks = [
  { href: "/compare/lovable-vs-bolt", label: "Lovable vs Bolt" },
  { href: "/compare/lovable-vs-cursor", label: "Lovable vs Cursor" },
  { href: "/compare/cursor-vs-windsurf", label: "Cursor vs Windsurf" },
  { href: "/compare", label: "All comparisons →" },
];

const resourceLinks = [
  { href: "/best-ai-app-builders", label: "Best AI app builders" },
  { href: "/guides", label: "Guides & tutorials" },
  { href: "/reviews", label: "All reviews" },
];

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/affiliate-disclosure", label: "Affiliate disclosure" },
  { href: "/privacy", label: "Privacy" },
];

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-paper/40">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-paper/65 transition-colors hover:text-paper"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-paper/10 bg-ink text-paper sm:mt-28">
      <div className="shell py-16 sm:py-20">
        {/* Brand + CTA band */}
        <div className="flex flex-col gap-8 pb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <Logo onDark />
            <p className="mt-4 text-[0.95rem] leading-relaxed text-paper/55">
              Independent, hands-on reviews and comparisons of AI app and web
              builders. We test the tools, score them ourselves, and tell you
              exactly where each one fits.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/reviews" className="btn btn-signal">
              Browse all reviews
            </Link>
            <Link href="/best-ai-app-builders" className="btn btn-secondary">
              See the rankings
            </Link>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid gap-10 border-t border-paper/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <FooterCol title="Top reviews" links={topReviews} />
          <FooterCol title="Compare" links={compareLinks} />
          <FooterCol title="Resources" links={resourceLinks} />
          <FooterCol title="Company" links={companyLinks} />
        </div>

        {/* Disclosure + bottom bar */}
        <div className="mt-16 border-t border-paper/10 pt-8">
          <Disclosure variant="line" className="max-w-3xl text-paper/60" />
          <div className="mt-6 flex flex-col gap-2 text-[0.8rem] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} Builder Review Hub</p>
            <p className="font-mono uppercase tracking-wider">
              Built for honest comparisons
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
