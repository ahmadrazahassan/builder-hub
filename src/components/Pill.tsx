import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Small mono pill label — used for hero eyebrows and tags. */
export function Pill({
  children,
  dot = false,
  className,
}: {
  children: ReactNode;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-hairline bg-paper/70 px-3.5 py-1.5 font-mono text-[0.7rem] font-medium uppercase tracking-wider text-muted backdrop-blur-sm",
        className,
      )}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-signal"
        />
      ) : null}
      {children}
    </span>
  );
}
