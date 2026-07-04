import { requireTool } from "@/content/tools";
import { ToolLogo } from "./ToolLogo";
import { CTAButton } from "./CTAButton";
import { cn } from "@/lib/cn";

/** Featured head-to-head card with a glossy "Compare" button. */
export function CompareCard({
  a,
  b,
  href,
  blurb,
  className,
}: {
  a: string;
  b: string;
  href: string;
  blurb: string;
  className?: string;
}) {
  const toolA = requireTool(a);
  const toolB = requireTool(b);

  return (
    <div
      className={cn(
        "flex flex-col rounded-3xl border border-hairline bg-paper p-6 transition duration-300 ease-desk hover:-translate-y-1 hover:border-muted/30 hover:shadow-xl",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <ToolLogo tool={toolA} size={48} alt="" />
        <span className="font-mono text-xs font-medium uppercase tracking-wider text-muted">
          vs
        </span>
        <ToolLogo tool={toolB} size={48} alt="" />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-ink">
        {toolA.name} vs {toolB.name}
      </h3>
      <p className="mt-2 grow text-sm leading-relaxed text-muted">{blurb}</p>
      <div className="mt-5">
        <CTAButton href={href} variant="secondary" className="btn-sm w-full">
          Compare {toolA.name} vs {toolB.name}
        </CTAButton>
      </div>
    </div>
  );
}
