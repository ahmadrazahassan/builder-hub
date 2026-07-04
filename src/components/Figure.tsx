/**
 * Guide figure. With `src` it renders a real screenshot inside a modern
 * browser-style frame; without one it falls back to a labelled placeholder.
 * Screenshots are served as-is (no next/image optimizer / sharp dependency).
 */
export function Figure({
  src,
  alt,
  caption,
  label = "Screenshot",
}: {
  src?: string;
  alt?: string;
  caption?: string;
  label?: string;
}) {
  if (!src) {
    return (
      <figure className="my-7">
        <div className="flex aspect-[16/9] items-center justify-center rounded-2xl border border-dashed border-hairline bg-mist">
          <span className="font-mono text-xs uppercase tracking-wider text-muted">
            {label}
          </span>
        </div>
        {caption ? (
          <figcaption className="mt-3 text-center text-sm text-muted">
            {caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <figure className="my-7">
      <div className="overflow-hidden rounded-2xl border border-hairline bg-paper shadow-[0_2px_4px_rgba(20,17,15,0.04),0_30px_60px_-32px_rgba(20,17,15,0.45)]">
        <div className="flex items-center gap-1.5 border-b border-hairline bg-mist px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-hairline" />
          <span className="size-2.5 rounded-full bg-hairline" />
          <span className="size-2.5 rounded-full bg-hairline" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt ?? caption ?? ""}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-sm text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
