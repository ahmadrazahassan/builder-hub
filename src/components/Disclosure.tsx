import Link from "next/link";
import { cn } from "@/lib/cn";

type DisclosureProps = {
  /** "banner" sits at the top of pages with affiliate CTAs; "line" is the footer one-liner. */
  variant?: "banner" | "line";
  className?: string;
};

const SENTENCE =
  "Some links on this site are affiliate links. If you sign up or buy through them we may earn a commission, at no extra cost to you. It never changes our ratings or what we recommend.";

export function Disclosure({ variant = "banner", className }: DisclosureProps) {
  if (variant === "line") {
    return (
      <p className={cn("text-sm leading-relaxed", className)}>
        <span className="font-mono text-[0.7rem] uppercase tracking-wider opacity-70">
          Disclosure
        </span>{" "}
        {SENTENCE}{" "}
        <Link
          href="/affiliate-disclosure"
          className="underline decoration-1 underline-offset-2 hover:decoration-2"
        >
          Read the full disclosure
        </Link>
        .
      </p>
    );
  }

  return (
    <aside
      aria-label="Affiliate disclosure"
      className={cn(
        "flex items-start gap-3 rounded-lg border border-hairline bg-mist px-4 py-3 text-sm leading-relaxed text-muted",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="mt-0.5 size-4 shrink-0 text-signal"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <circle cx="10" cy="10" r="8" />
        <path d="M10 9v4.5" strokeLinecap="round" />
        <circle cx="10" cy="6.4" r="0.4" fill="currentColor" stroke="none" />
      </svg>
      <p>
        {SENTENCE}{" "}
        <Link
          href="/affiliate-disclosure"
          className="font-medium text-signal underline decoration-1 underline-offset-2 hover:decoration-2"
        >
          Learn more
        </Link>
        .
      </p>
    </aside>
  );
}
