import { CheckIcon, DashIcon } from "./icons";

export function BestForGrid({
  bestFor,
  notIdealFor,
}: {
  bestFor: string[];
  notIdealFor: string[];
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="rounded-2xl border border-signal/20 bg-signal/[0.04] p-6">
        <h3 className="font-display text-lg font-semibold text-ink">Best for</h3>
        <ul className="mt-4 space-y-2.5">
          {bestFor.map((x) => (
            <li key={x} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-signal" />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-hairline bg-mist p-6">
        <h3 className="font-display text-lg font-semibold text-ink">
          Not ideal for
        </h3>
        <ul className="mt-4 space-y-2.5">
          {notIdealFor.map((x) => (
            <li key={x} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
              <DashIcon className="mt-0.5 size-4 shrink-0 text-muted" />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
