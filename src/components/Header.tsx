"use client";

import { useState } from "react";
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

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "";
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="mx-auto max-w-[75rem]">
        {/* Floating glass bar */}
        <div className="relative flex h-14 items-center justify-between gap-3 rounded-2xl border border-hairline bg-paper/70 px-3 shadow-[0_1px_2px_rgba(20,17,15,0.04),0_12px_34px_-20px_rgba(20,17,15,0.45)] backdrop-blur-xl sm:h-16 sm:px-4">
          <Link
            href="/"
            aria-label="Ledger Businesses — home"
            className="rounded-md pl-1"
          >
            <Logo />
          </Link>

          {/* Centered nav */}
          <nav
            aria-label="Primary"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 md:flex"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-mist text-ink"
                    : "text-muted hover:bg-mist/60 hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link
              href="/best-ai-app-builders"
              className="btn btn-primary btn-sm"
            >
              See the rankings
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-lg text-ink hover:bg-mist md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav
            id="mobile-nav"
            aria-label="Primary mobile"
            className="mt-2 rounded-2xl border border-hairline bg-paper/95 p-2 shadow-lg backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-0.5">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-3 py-3 text-base font-medium",
                    isActive(item.href) ? "bg-mist text-ink" : "text-muted",
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/best-ai-app-builders"
                onClick={() => setOpen(false)}
                className="btn btn-primary mt-2 w-full"
              >
                See the rankings
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
