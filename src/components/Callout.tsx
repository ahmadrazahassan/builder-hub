import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CalloutTone = "info" | "tip" | "warn";

const TONE: Record<CalloutTone, string> = {
  info: "border-signal/25 bg-signal/[0.05]",
  tip: "border-hairline bg-mist",
  warn: "border-ember/30 bg-ember/[0.06]",
};

/** Inline note box for review/guide bodies (tips, context, caveats). */
export function Callout({
  children,
  title,
  tone = "info",
}: {
  children: ReactNode;
  title?: string;
  tone?: CalloutTone;
}) {
  return (
    <div
      className={cn(
        "my-6 rounded-xl border p-4 text-[0.95rem] leading-relaxed sm:p-5",
        TONE[tone],
      )}
    >
      {title ? (
        <p className="mb-1.5 font-display text-base font-semibold text-ink">
          {title}
        </p>
      ) : null}
      <div className="text-muted [&>p]:m-0 [&>p+p]:mt-2">{children}</div>
    </div>
  );
}
