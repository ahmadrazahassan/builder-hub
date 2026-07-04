import Image from "next/image";
import type { Tool } from "@/content/tools";
import { cn } from "@/lib/cn";

/**
 * A tool's real logo, rendered bare (no chip/background) with a subtle corner
 * rounding so full-bleed app icons read as icons and transparent glyphs sit
 * cleanly on the page. Served unoptimized — small brand assets, no sharp needed.
 * Pass alt="" where the tool name already appears as adjacent text.
 */
export function ToolLogo({
  tool,
  size = 48,
  alt,
  className,
}: {
  tool: Tool;
  size?: number;
  alt?: string;
  className?: string;
}) {
  return (
    <Image
      src={tool.logo}
      alt={alt ?? `${tool.name} logo`}
      width={size}
      height={size}
      unoptimized
      className={cn("shrink-0 rounded-[22%] object-contain", className)}
      style={{ width: size, height: size }}
    />
  );
}
