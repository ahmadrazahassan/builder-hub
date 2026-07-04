import {
  Bricolage_Grotesque,
  Hanken_Grotesk,
  IBM_Plex_Mono,
} from "next/font/google";

/**
 * Self-hosted fonts via next/font (no render-blocking Google <link>; the files
 * are downloaded at build time and served from our own origin).
 *
 * THE BUILD DESK type system:
 *   - Display  → Bricolage Grotesque : characterful editorial display, used large.
 *   - Body     → Hanken Grotesk      : warm, highly readable at a 17px base.
 *   - Utility  → IBM Plex Mono        : spec sheets, ratings, pricing, eyebrows.
 *
 * Everything in the UI consumes the --font-display / --font-sans / --font-mono
 * CSS variables, so swapping a face only means changing the loader calls here.
 */

export const fontSans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans-src",
  display: "swap",
});

export const fontMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono-src",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const fontDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display-src",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const fontClassName = `${fontSans.variable} ${fontMono.variable} ${fontDisplay.variable}`;
