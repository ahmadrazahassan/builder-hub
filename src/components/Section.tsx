import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  children: ReactNode;
  className?: string;
  /** Inner shell className (layout of the content). */
  innerClassName?: string;
  bg?: "paper" | "mist" | "ink";
  size?: "sm" | "md" | "lg";
  id?: string;
  as?: "section" | "div";
};

const PAD: Record<NonNullable<SectionProps["size"]>, string> = {
  sm: "py-12 sm:py-16",
  md: "py-16 sm:py-24",
  lg: "py-20 sm:py-28",
};

const BG: Record<NonNullable<SectionProps["bg"]>, string> = {
  paper: "",
  mist: "bg-mist",
  ink: "bg-ink text-paper",
};

/** Consistent vertical rhythm + optional full-bleed background, content in the shell. */
export function Section({
  children,
  className,
  innerClassName,
  bg = "paper",
  size = "md",
  id,
  as: Tag = "section",
}: SectionProps) {
  return (
    <Tag id={id} className={cn(BG[bg], PAD[size], className)}>
      <div className={cn("shell", innerClassName)}>{children}</div>
    </Tag>
  );
}
