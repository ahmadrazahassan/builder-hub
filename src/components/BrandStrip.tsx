import Link from "next/link";
import { reviewedTools } from "@/content/tools";
import { ToolLogo } from "./ToolLogo";
import { cn } from "@/lib/cn";

/** Centered row of reviewed builders (Lovable first), each linking to its review. */
export function BrandStrip({ className }: { className?: string }) {
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14",
        className,
      )}
    >
      {reviewedTools.map((tool) => (
        <li key={tool.slug}>
          <Link
            href={`/reviews/${tool.slug}`}
            className="group flex flex-col items-center gap-2.5"
          >
            <ToolLogo
              tool={tool}
              size={52}
              alt=""
              className="transition duration-200 ease-desk group-hover:-translate-y-0.5 group-hover:shadow-md"
            />
            <span className="font-display text-sm font-semibold text-muted transition-colors group-hover:text-ink">
              {tool.name}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
