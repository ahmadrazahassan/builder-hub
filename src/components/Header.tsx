"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/reviews", label: "Reviews" },
  { href: "/compare", label: "Compare" },
  { href: "/best-ai-app-builders", label: "Best Builders" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
];

/**
 * Full-bleed editorial bar: flat, square, and anchored to the page rather than
 * floating over it. It starts transparent so the hero reads as one surface,
 * then settles onto solid paper with a single hairline once you scroll.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() ?? "";
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the panel is open, don't let the page scroll behind it.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-hairline bg-paper"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="shell flex h-16 items-center gap-6 md:h-[4.5rem] lg:gap-10">
        <Link
          href="/"
          aria-label="Ledger Businesses — home"
          className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
        >
          <Logo />
        </Link>

        {/* Left-aligned nav, sitting with the wordmark rather than centred. */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 md:flex lg:gap-7"
        >
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative whitespace-nowrap py-1 text-[0.9rem] transition-colors duration-200",
                  active
                    ? "font-medium text-ink"
                    : "text-muted hover:text-ink",
                )}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 h-[2px] w-full bg-signal"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* The CTA only earns its place once the row has room for it. */}
        <div className="ml-auto hidden lg:block">
          <Link
            href="/best-ai-app-builders"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-ink px-4 py-2.5 text-[0.85rem] font-medium text-paper transition-colors duration-200 hover:bg-ink/85"
          >
            See the rankings
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="size-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 ml-auto inline-flex size-10 items-center justify-center text-ink md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M3 8h18M3 16h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile: a full-height panel, not a floating dropdown card. */}
      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-paper md:hidden"
        >
          <nav aria-label="Primary mobile" className="shell py-4">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between border-b border-hairline py-5 font-display text-2xl tracking-tight transition-colors",
                    active ? "text-ink" : "text-muted",
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-signal"
                    />
                  )}
                </Link>
              );
            })}

            <Link
              href="/best-ai-app-builders"
              onClick={() => setOpen(false)}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 py-4 font-medium text-paper"
            >
              See the rankings
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
