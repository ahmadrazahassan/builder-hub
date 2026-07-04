import type { Faq as FaqItem } from "@/content/reviews/_registry";

/** Accessible accordion FAQ using native <details>/<summary> (works without JS). */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-paper">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
            <span>{f.q}</span>
            <span
              aria-hidden="true"
              className="grid size-6 shrink-0 place-items-center rounded-full border border-hairline text-muted transition-transform duration-200 group-open:rotate-45"
            >
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M8 3v10M3 8h10" />
              </svg>
            </span>
          </summary>
          <p className="-mt-1 px-5 pb-5 text-[0.95rem] leading-relaxed text-muted">
            {f.a}
          </p>
        </details>
      ))}
    </div>
  );
}
