import type { Tool } from "@/content/tools";
import type { SpecRow } from "@/content/compare/_registry";
import { ToolLogo } from "./ToolLogo";
import { CheckIcon } from "./icons";
import { cn } from "@/lib/cn";

const GRID = "grid grid-cols-[minmax(5.25rem,0.85fr)_1fr_1fr]";

function ColHeader({ tool }: { tool: Tool }) {
  return (
    <div className="flex flex-col items-center gap-2 p-3 text-center sm:p-4">
      <ToolLogo tool={tool} size={36} alt="" />
      <span className="font-display text-sm font-semibold leading-tight text-ink">
        {tool.name}
      </span>
    </div>
  );
}

function Cell({ value, win }: { value: string; win: boolean }) {
  return (
    <div
      className={cn(
        "flex items-start gap-1.5 p-3 text-sm leading-snug sm:p-4",
        win ? "bg-ember/[0.07] font-medium text-ink" : "text-muted",
      )}
    >
      {win ? (
        <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-ember" />
      ) : null}
      <span>{value}</span>
    </div>
  );
}

/**
 * The Build Desk signature for comparisons: a side-by-side spec diff. The
 * winning value per row is highlighted in --ember, so the trade-offs are
 * scannable at a glance. Semantically a table for assistive tech.
 */
export function SpecDiff({
  a,
  b,
  rows,
}: {
  a: Tool;
  b: Tool;
  rows: SpecRow[];
}) {
  return (
    <div
      role="table"
      aria-label={`${a.name} versus ${b.name} specifications`}
      className="overflow-hidden rounded-2xl border border-hairline bg-paper"
    >
      <div role="row" className={cn(GRID, "border-b border-hairline bg-mist")}>
        <div role="columnheader" aria-hidden="true" className="p-3 sm:p-4" />
        <div role="columnheader">
          <ColHeader tool={a} />
        </div>
        <div role="columnheader">
          <ColHeader tool={b} />
        </div>
      </div>

      <div className="divide-y divide-hairline">
        {rows.map((row) => (
          <div key={row.label} role="row" className={GRID}>
            <div
              role="rowheader"
              className="flex items-center p-3 font-mono text-[0.64rem] uppercase tracking-wider text-muted sm:p-4 sm:text-xs"
            >
              {row.label}
            </div>
            <div role="cell">
              <Cell value={row.a} win={row.winner === "a"} />
            </div>
            <div role="cell">
              <Cell value={row.b} win={row.winner === "b"} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
