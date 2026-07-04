import Link from "next/link";
import { toolsByRating } from "@/content/tools";
import { ToolLogo } from "./ToolLogo";

/**
 * Auto-scrolling strip of every builder we cover. The list is duplicated so the
 * CSS translateX(-50%) loop is seamless; the second copy is hidden from
 * assistive tech and keyboard order. Pauses on hover.
 */
export function LogoMarquee() {
  const count = toolsByRating.length;
  const items = [...toolsByRating, ...toolsByRating];

  return (
    <div className="marquee-mask overflow-hidden py-2">
      <ul className="marquee-track gap-8 sm:gap-12">
        {items.map((tool, i) => {
          const isClone = i >= count;
          return (
            <li key={i} aria-hidden={isClone || undefined}>
              <Link
                href={`/reviews/${tool.slug}`}
                tabIndex={isClone ? -1 : undefined}
                className="flex shrink-0 items-center gap-3 opacity-80 transition-opacity hover:opacity-100"
              >
                <ToolLogo tool={tool} size={56} alt="" />
                <span className="whitespace-nowrap font-display text-base font-semibold text-muted">
                  {tool.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
