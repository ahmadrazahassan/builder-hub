/**
 * Typed content model for every builder we cover.
 *
 * Editorial note on honesty: `rating` is an *editorial* score (our opinion from
 * hands-on testing), not an aggregate of user reviews — there are no invented
 * "1,200 people rated this" numbers anywhere on this site. Pricing is summarised
 * and dated; always verify current pricing on the vendor's site (reviews carry a
 * dated caveat). `url` is always the tool's real marketing site — affiliate and
 * tracking links are resolved separately at render time (see
 * src/lib/affiliates.ts) so schema.org output keeps pointing at the vendor.
 */

export type ToolCategory = "ai-app-builder" | "ai-web-builder" | "ai-coding";

export type Tool = {
  slug: string;
  name: string;
  tagline: string;
  /** Path under /public, e.g. /logos/lovable.svg */
  logo: string;
  /** Marketing site — also the fallback when no affiliate link is configured. */
  url: string;
  category: ToolCategory;
  /** Editorial score, 0–5, one decimal. */
  rating: number;
  /** Short, dated pricing summary. Verify current pricing on the vendor site. */
  pricingFrom: string;
  pros: string[];
  cons: string[];
  /** One sentence. */
  bestFor: string;
  /** One–two sentence editorial summary. */
  verdict: string;
  /** Does this tool have a full review page on the site? */
  hasReview: boolean;
};

export const tools: Tool[] = [
  {
    slug: "lovable",
    name: "Lovable",
    tagline: "Prompt-to-app, full-stack, in your browser.",
    logo: "/logos/lovable.png",
    url: "https://lovable.dev",
    category: "ai-app-builder",
    rating: 4.6,
    pricingFrom: "Free, then ~$25/mo",
    pros: [
      "Generates genuinely full-stack web apps — UI, state, and a Supabase backend — from plain language.",
      "Cohesive, opinionated stack (React + Vite + Supabase) means fewer broken hand-offs between layers.",
      "Two-way GitHub sync and one-click deploy with custom domains keep you from getting locked in.",
      "Visual edit mode and design import make small UI tweaks fast without burning generation credits.",
    ],
    cons: [
      "Credit-based pricing can climb quickly on iteration-heavy projects.",
      "Opinionated stack: if you don't want React or Supabase, it's the wrong tool.",
      "Very custom or unusual backend logic still benefits from a developer reviewing the output.",
    ],
    bestFor:
      "Non-technical founders and designers who want a polished, full-stack web app or MVP shipped fast.",
    verdict:
      "The most cohesive prompt-to-app experience for full-stack web apps today — as long as you're happy on its React + Supabase stack.",
    hasReview: true,
  },
  {
    slug: "bolt",
    name: "Bolt.new",
    tagline: "A real dev environment in the browser, driven by AI.",
    logo: "/logos/bolt.png",
    url: "https://bolt.new",
    category: "ai-app-builder",
    rating: 4.3,
    pricingFrom: "Free, then ~$20/mo",
    pros: [
      "Runs a full Node dev environment in-browser via WebContainers — install npm packages, run servers, see real output.",
      "Framework-agnostic: React, Next.js, Vite, Astro, Svelte and more, rather than one fixed stack.",
      "Strong fit for developers who want to read, edit and own the code directly.",
      "Straightforward deploy to Netlify from inside the editor.",
    ],
    cons: [
      "Token consumption is fast, and error-fix loops can quietly eat your budget.",
      "Less hand-holding than app-first builders; non-developers can get stuck.",
      "Output quality swings more between prompts than the most polished tools.",
    ],
    bestFor:
      "Developers who want framework flexibility and a real, runnable in-browser environment.",
    verdict:
      "The most flexible browser-based builder if you're comfortable with code; watch the token burn on long sessions.",
    hasReview: true,
  },
  {
    slug: "v0",
    name: "v0",
    tagline: "Generative UI for Next.js, from Vercel.",
    logo: "/logos/v0.png",
    url: "https://v0.app",
    category: "ai-app-builder",
    rating: 4.2,
    pricingFrom: "Free, then ~$20/mo",
    pros: [
      "Best-in-class at generating clean React / Next.js UI with Tailwind and shadcn/ui.",
      "Output is idiomatic, readable code you can drop straight into a real project.",
      "Tight integration with the Vercel and Next.js ecosystem, including deploys.",
      "Excellent for turning a screenshot or description into production-grade components.",
    ],
    cons: [
      "Strongest on front-end/UI; full backend workflows are newer and less complete.",
      "Leans into the Vercel/Next.js ecosystem — great if you live there, friction if you don't.",
      "Credit limits on lower tiers can interrupt longer building sessions.",
    ],
    bestFor:
      "Front-end developers and teams generating polished Next.js + shadcn interfaces quickly.",
    verdict:
      "Unmatched for clean Next.js/shadcn front-ends; lean on it for UI first, and treat full-stack as a bonus.",
    hasReview: true,
  },
  {
    slug: "base44",
    name: "Base44",
    tagline: "Batteries-included app builder with a built-in backend.",
    logo: "/logos/base44.png",
    url: "https://base44.com",
    category: "ai-app-builder",
    rating: 4.0,
    pricingFrom: "Free, then ~$20/mo",
    pros: [
      "Truly all-in-one: database, auth and backend are built in, with nothing external to wire up.",
      "Very approachable for non-developers building internal tools and simple SaaS.",
      "Fast path from idea to a working, data-backed app without touching infrastructure.",
      "Backed by Wix since 2025, which adds distribution and staying power.",
    ],
    cons: [
      "Younger ecosystem and smaller community than the established players.",
      "Less code ownership and export flexibility — you trade control for convenience.",
      "Opinionated, managed hosting; not built for teams that want to self-host.",
    ],
    bestFor:
      "Non-developers building internal tools or simple SaaS who don't want to manage a backend.",
    verdict:
      "The most batteries-included option for non-devs: you give up some control in exchange for never touching infrastructure.",
    hasReview: true,
  },
  {
    slug: "replit",
    name: "Replit",
    tagline: "An AI agent inside a full cloud IDE and host.",
    logo: "/logos/replit.png",
    url: "https://replit.com",
    category: "ai-coding",
    rating: 4.3,
    pricingFrom: "Free, then ~$20/mo",
    pros: [
      "Replit Agent builds full apps from a prompt inside a complete cloud IDE — edit, run and host in one place.",
      "No local setup: real environments, databases, secrets and one-click hosting are built in.",
      "Huge, established ecosystem with multiplayer collaboration and a massive community.",
      "You can drop into the actual code at any point, which makes it great for learning.",
    ],
    cons: [
      "Agent usage is metered with effort-based pricing that can be hard to predict on big builds.",
      "More moving parts than a focused prompt-to-app tool; it can feel heavy for a simple page.",
      "Output still benefits from someone who can read code when the agent gets stuck.",
    ],
    bestFor:
      "Developers and learners who want an AI agent plus a full cloud IDE and hosting in one place.",
    verdict:
      "A powerful AI agent wrapped in a complete cloud dev environment — best when you value the whole IDE-and-hosting package, not just generation.",
    hasReview: true,
  },
  {
    slug: "framer",
    name: "Framer",
    tagline: "AI website builder with designer-grade output.",
    logo: "/logos/framer.png",
    url: "https://framer.com",
    category: "ai-web-builder",
    rating: 4.4,
    pricingFrom: "Free, then ~$10/mo",
    pros: [
      "Generates beautiful, responsive marketing sites from a prompt, with genuinely designer-grade output.",
      "Best-in-class visual control — fine-tune everything after generating, down to the pixel.",
      "Built-in CMS, hosting, animations and SEO controls; publish to a custom domain fast.",
      "Outstanding for landing pages, portfolios and marketing sites.",
    ],
    cons: [
      "It builds websites, not full data-backed applications — there's no real backend logic.",
      "Per-site pricing can add up if you run several projects at once.",
      "Advanced layouts still have a learning curve despite the AI head start.",
    ],
    bestFor:
      "Designers and marketers who want a polished, animated marketing site without code.",
    verdict:
      "The best AI website builder for design quality — just remember it's for sites and marketing pages, not full applications.",
    hasReview: true,
  },
  {
    slug: "webflow",
    name: "Webflow",
    tagline: "Visual web development platform, now with AI.",
    logo: "/logos/webflow.png",
    url: "https://webflow.com",
    category: "ai-web-builder",
    rating: 4.1,
    pricingFrom: "Free, then ~$14/mo",
    pros: [
      "Industry-standard visual builder with precise, production-grade control over layout and styling.",
      "Powerful CMS, interactions and hosting for serious marketing sites.",
      "AI features speed up content and layout without giving up Webflow's depth.",
      "Huge ecosystem of templates, plugins and agency expertise.",
    ],
    cons: [
      "Steeper learning curve — it's closer to real web development than a prompt-to-app tool.",
      "AI is an add-on to a visual builder rather than the core generation flow.",
      "Stacked pricing (site plans plus workspace plans) gets complicated.",
    ],
    bestFor:
      "Teams and agencies building professional marketing sites who want deep visual control.",
    verdict:
      "The most powerful visual web builder, with AI layered on top — brilliant for marketing sites if you'll invest in the learning curve.",
    hasReview: true,
  },
  {
    slug: "bubble",
    name: "Bubble",
    tagline: "No-code app builder with AI, for real web apps.",
    logo: "/logos/bubble.png",
    url: "https://bubble.io",
    category: "ai-app-builder",
    rating: 3.9,
    pricingFrom: "Free, then ~$32/mo",
    pros: [
      "Builds genuinely complex, data-driven web apps without code — workflows, database and logic.",
      "Mature platform with a vast plugin ecosystem and a large community.",
      "AI features help scaffold and edit apps faster than classic Bubble.",
      "Capable of powering real, production SaaS products.",
    ],
    cons: [
      "Real learning curve; the power comes with genuine complexity.",
      "Performance and pricing can become concerns as apps scale.",
      "Closer to visual programming than to 'describe it and go'.",
    ],
    bestFor:
      "Non-developers building genuinely complex, data-driven web apps without writing code.",
    verdict:
      "The most capable no-code app builder for complex apps — powerful, but expect to learn it rather than just prompt it.",
    hasReview: true,
  },
  {
    slug: "create",
    name: "Create",
    tagline: "Prompt-to-app builder that turns words into software.",
    logo: "/logos/create.png",
    url: "https://www.create.xyz",
    category: "ai-app-builder",
    rating: 4.0,
    pricingFrom: "Free, then ~$19/mo",
    pros: [
      "Turns plain-language prompts into working apps and sites with a friendly, fast workflow.",
      "Built-in integrations let you add real functionality without setup.",
      "Approachable for non-developers while still producing deployable results.",
      "Very quick from idea to a shareable, working prototype.",
    ],
    cons: [
      "Younger and smaller than the established players, with a lighter ecosystem.",
      "Less depth and control than developer-first or mature no-code tools.",
      "Best for simpler apps; complex logic can hit limits.",
    ],
    bestFor:
      "Non-developers who want the fastest path from a written idea to a working app.",
    verdict:
      "A friendly prompt-to-app builder that's great for simpler projects — promising, if less proven than the bigger names.",
    hasReview: true,
  },
  {
    slug: "cursor",
    name: "Cursor",
    tagline: "The AI code editor developers live in.",
    logo: "/logos/cursor.png",
    url: "https://cursor.com",
    category: "ai-coding",
    rating: 4.5,
    pricingFrom: "Free, then ~$20/mo",
    pros: [
      "A genuinely great editor (a VS Code fork) with best-in-class AI built deep in — tab completion, chat and an agent.",
      "Agent mode makes confident multi-file changes across a real codebase with strong context awareness.",
      "Keeps you in full control of the code; ideal for professional developers on serious projects.",
      "Fast and polished, and it keeps your existing VS Code extensions and workflow.",
    ],
    cons: [
      "It's a code editor, not a no-code builder — you need to be a developer to get value.",
      "Heavy AI usage pushes you onto paid tiers, and costs rise with how much you lean on it.",
      "The agent is an accelerator, not autopilot; its changes still need review.",
    ],
    bestFor:
      "Professional developers who want the best AI assistance inside a real, full-control code editor.",
    verdict:
      "The AI editor most working developers reach for — unmatched if you write code, irrelevant if you don't.",
    hasReview: true,
  },
  {
    slug: "windsurf",
    name: "Windsurf",
    tagline: "Agentic IDE with a flow-state AI (formerly Codeium).",
    logo: "/logos/windsurf.ico",
    url: "https://windsurf.com",
    category: "ai-coding",
    rating: 4.4,
    pricingFrom: "Free, then ~$15/mo",
    pros: [
      "Its 'Cascade' agent keeps deep context across your codebase for smooth, multi-step changes.",
      "A clean, focused editor designed around AI flow rather than bolting it on.",
      "Generous free tier and competitive pricing for individuals.",
      "Strong autocomplete and agentic editing that rival the very best.",
    ],
    cons: [
      "Like the others, it's a developer tool — no value without coding.",
      "The space moves fast; feature parity with Cursor shifts month to month.",
      "Ownership changes in 2025 added some uncertainty about its direction.",
    ],
    bestFor:
      "Developers who want a polished agentic IDE with strong whole-codebase context and a generous free tier.",
    verdict:
      "A serious Cursor alternative with excellent codebase-aware agents — pick it on feel and pricing as much as features.",
    hasReview: true,
  },
  {
    slug: "kiro",
    name: "Kiro",
    tagline: "Agentic IDE with spec-driven development, from AWS.",
    logo: "/logos/kiro.png",
    url: "https://kiro.dev",
    category: "ai-coding",
    rating: 4.2,
    pricingFrom: "Free, then ~$19/mo",
    pros: [
      "Spec-driven workflow: Kiro turns requirements into specs, plans and tasks before it writes code.",
      "Agent hooks automate routine steps — tests, docs, checks — as you work.",
      "Backed by AWS, with a clear focus on taking AI work from prototype to production.",
      "A real IDE aimed at shipping maintainable software, not just quick demos.",
    ],
    cons: [
      "Newer than Cursor, with a smaller ecosystem and still-maturing polish.",
      "The spec-driven process is powerful but can feel heavy for quick, throwaway tasks.",
      "It's for developers; there's no no-code path for non-technical builders.",
    ],
    bestFor:
      "Developers who want an agentic IDE with structure — specs and tasks — for production-grade work.",
    verdict:
      "A thoughtful, spec-driven take on the agentic IDE from AWS — promising for serious builds, if younger than its rivals.",
    hasReview: true,
  },
];

const bySlug = new Map(tools.map((tool) => [tool.slug, tool]));

export function getTool(slug: string): Tool | undefined {
  return bySlug.get(slug);
}

/** Throws if the slug is unknown — use where the slug is known-good (content). */
export function requireTool(slug: string): Tool {
  const tool = bySlug.get(slug);
  if (!tool) throw new Error(`Unknown tool slug: ${slug}`);
  return tool;
}

export const reviewedTools = tools.filter((tool) => tool.hasReview);

/** Editorial ranking, highest score first (ties keep source order). */
export const toolsByRating = [...tools].sort((a, b) => b.rating - a.rating);
