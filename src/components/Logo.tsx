import { cn } from "@/lib/cn";

/**
 * Wordmark + a small "terminal prompt" tile — the dev-tool signature.
 * The blue tile reads on both light and dark; only the wordmark colour flips.
 */
export function Logo({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 28 28" className="size-7 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="7" fill="var(--color-signal)" />
        <path
          d="M9 10.5 12.5 14 9 17.5"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M15 17.5h4" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span
        className={cn(
          "font-display text-[1.05rem] font-semibold leading-none tracking-tight",
          onDark ? "text-paper" : "text-ink",
        )}
      >
        Ledger
        <span className={onDark ? "text-paper/55" : "text-muted"}>
          {" "}
          Businesses
        </span>
      </span>
    </span>
  );
}
