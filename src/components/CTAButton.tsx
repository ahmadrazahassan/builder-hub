import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

const VARIANTS: Record<Variant, string> = {
  // Internal CTAs use ink (dark) to stay visually distinct from the blue
  // affiliate CTAs. All share the glossy .btn system.
  primary: "btn btn-primary",
  secondary: "btn btn-secondary",
  ghost: "btn btn-ghost",
};

/** Styled internal link (Next <Link>) — for on-site navigation CTAs. */
export function CTAButton({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={href} className={cn(VARIANTS[variant], className)}>
      {children}
    </Link>
  );
}
