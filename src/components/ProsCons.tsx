import type { Tool } from "@/content/tools";
import { CheckIcon, CrossIcon } from "./icons";

/** Pros / trade-offs from the tool data, in the spec-sheet style. */
export function ProsCons({ tool }: { tool: Tool }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="rounded-2xl border border-hairline bg-paper p-6">
        <h3 className="font-display text-lg font-semibold text-ink">
          What we like
        </h3>
        <ul className="mt-4 space-y-3">
          {tool.pros.map((p) => (
            <li
              key={p}
              className="flex gap-3 text-[0.95rem] leading-relaxed text-ink"
            >
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-signal" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-hairline bg-paper p-6">
        <h3 className="font-display text-lg font-semibold text-ink">
          The trade-offs
        </h3>
        <ul className="mt-4 space-y-3">
          {tool.cons.map((c) => (
            <li
              key={c}
              className="flex gap-3 text-[0.95rem] leading-relaxed text-ink"
            >
              <CrossIcon className="mt-0.5 size-4 shrink-0 text-muted" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
