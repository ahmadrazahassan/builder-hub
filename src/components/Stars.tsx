import { cn } from "@/lib/cn";

const STAR_PATH =
  "M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.9l-4.95 2.6.94-5.5-4-3.9 5.53-.8z";

function StarRow({ filled }: { filled: boolean }) {
  return (
    <span className="flex w-max gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="size-[1.05em] shrink-0"
          fill={filled ? "var(--color-ember)" : "var(--color-hairline)"}
          aria-hidden="true"
        >
          <path d={STAR_PATH} />
        </svg>
      ))}
    </span>
  );
}

/**
 * Editorial rating meter. An ember-filled star row is clipped to rating/5 over a
 * hairline base row, giving accurate fractional fills (e.g. 4.6 → 4.6 stars).
 */
export function Stars({
  rating,
  className,
}: {
  rating: number;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <span
      role="img"
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
      className={cn("relative inline-flex align-middle", className)}
    >
      <StarRow filled={false} />
      <span
        className="absolute left-0 top-0 overflow-hidden"
        style={{ width: `${pct}%` }}
        aria-hidden="true"
      >
        <StarRow filled />
      </span>
    </span>
  );
}
