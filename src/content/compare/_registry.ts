export type SpecWinner = "a" | "b" | "tie";

export type SpecRow = {
  label: string;
  a: string;
  b: string;
  winner: SpecWinner;
};

export type Dimension = { heading: string; body: string };

export type Comparison = {
  slug: string;
  /** Tool slugs. */
  a: string;
  b: string;
  title: string;
  /** Who should read + the bottom line, 2–4 sentences. */
  intro: string;
  /** Slug of the tool we'd pick overall. */
  pickSlug: string;
  pickReason: string;
  dimensions: Dimension[];
  specRows: SpecRow[];
  faqs: { q: string; a: string }[];
  updated: string;
};

export const comparisons: Record<string, Comparison> = {
  "lovable-vs-bolt": {
    slug: "lovable-vs-bolt",
    a: "lovable",
    b: "bolt",
    title: "Lovable vs Bolt.new",
    updated: "2026-06-22",
    intro:
      "Both turn AI prompts into real web apps, but they pull in different directions. Lovable hands you a polished, full-stack app on a fixed stack; Bolt.new gives developers a real in-browser environment and total framework freedom. If you want the shortest path from idea to a working product, Lovable wins. If you want to own and shape the code across any stack, Bolt is the better fit.",
    pickSlug: "lovable",
    pickReason:
      "For most people — especially non-developers shipping an MVP — Lovable's cohesive full-stack output and gentler learning curve make it the safer first choice. Choose Bolt if you're a developer who values framework freedom and direct control of the code over hand-holding.",
    dimensions: [
      {
        heading: "Output quality",
        body: "Lovable's commitment to one stack pays off in coherence: front-end, auth and database are generated to work together, so first results feel finished rather than scaffolded. Bolt's output is more variable — excellent with clear guidance, rougher when you let it run — but it can target far more than React.",
      },
      {
        heading: "Stack & flexibility",
        body: "This is the core trade-off. Lovable is React + Vite + Supabase, full stop. Bolt runs a real Node environment and will scaffold React, Next.js, Vite, Astro, Svelte and more, installing real npm packages right in the browser.",
      },
      {
        heading: "Learning curve",
        body: "Lovable is built for non-developers and it shows; the conversational flow and visual edits keep you moving. Bolt assumes more comfort with code, and when the model stalls, a little development knowledge is usually what unsticks you.",
      },
      {
        heading: "Pricing & cost control",
        body: "Both have free tiers and land around $20–25/mo to start. Bolt's token model can burn fast on long, error-prone sessions; Lovable's credits reward using visual edits for small changes and saving prompts for real logic.",
      },
      {
        heading: "Deploy & ownership",
        body: "Lovable deploys in one click with custom domains and syncs to GitHub, so the code isn't trapped. Bolt gives you full code access in-browser and deploys to Netlify. Neither locks you in — they just get you out in different ways.",
      },
    ],
    specRows: [
      { label: "Output quality", a: "Polished full-stack apps", b: "Varies; strong with guidance", winner: "a" },
      { label: "Frameworks", a: "React + Vite (fixed)", b: "Any — React, Next, Svelte…", winner: "b" },
      { label: "Backend", a: "Built in (Supabase)", b: "Bring your own", winner: "a" },
      { label: "Code ownership", a: "Two-way GitHub sync", b: "Full in-browser code access", winner: "b" },
      { label: "Beginner-friendly", a: "Designed for non-devs", b: "Developer-oriented", winner: "a" },
      { label: "Runtime", a: "Managed live preview", b: "Real Node in the browser", winner: "b" },
      { label: "Deploy", a: "One-click + custom domain", b: "Netlify deploy", winner: "a" },
      { label: "Pricing from", a: "Free, then ~$25/mo", b: "Free, then ~$20/mo", winner: "tie" },
    ],
    faqs: [
      {
        q: "Is Lovable or Bolt better for beginners?",
        a: "Lovable. Its conversational, full-stack workflow and visual editing are designed for non-developers, whereas Bolt is happier in the hands of someone comfortable reading and editing code.",
      },
      {
        q: "Which gives me more control over the code?",
        a: "Bolt. It runs a real in-browser dev environment with full code access across many frameworks. Lovable also lets you own the code via GitHub sync, but it's fixed to React and Supabase.",
      },
      {
        q: "Do they cost about the same?",
        a: "Roughly — both start free and move to around $20–25/mo. Keep an eye on Bolt's token consumption on long sessions; it can add up faster than you expect.",
      },
    ],
  },

  "lovable-vs-v0": {
    slug: "lovable-vs-v0",
    a: "lovable",
    b: "v0",
    title: "Lovable vs v0",
    updated: "2026-06-22",
    intro:
      "These tools overlap less than they first appear. v0 is the best generative-UI tool going — describe a screen, get clean React and shadcn/ui you can paste into a project. Lovable builds the whole app, backend included. If your hard part is the interface and you're a developer, v0 is superb. If you want a complete, deployable product without assembling the backend yourself, Lovable is the one.",
    pickSlug: "lovable",
    pickReason:
      "If you need a finished, full-stack app, Lovable is the pick — it does the parts v0 leaves to you. Reach for v0 when the UI is the work and you're happy wiring up everything behind it; the two even pair well together.",
    dimensions: [
      {
        heading: "UI generation",
        body: "v0 is in a class of its own here, producing idiomatic React with Tailwind and shadcn/ui that's genuinely close to shippable. Lovable's UI is good and, crucially, already wired into a working app rather than handed over as loose components.",
      },
      {
        heading: "Full-stack capability",
        body: "Lovable generates the database, auth and APIs alongside the front-end. v0 has moved toward full-stack, but its strength — and the reason to use it — remains the interface.",
      },
      {
        heading: "Who does the assembly",
        body: "With Lovable you describe a product and get an app. With v0 you get excellent pieces and you (or your team) assemble them into a product. That's the real dividing line between them.",
      },
      {
        heading: "Ecosystem",
        body: "v0 is tightly bound to Next.js and Vercel — wonderful if you already live there. Lovable's React + Supabase stack is opinionated in a different direction, with one-click deploy and custom domains built in.",
      },
      {
        heading: "Pricing",
        body: "Both start free and around $20/mo. v0's credits meter generations; Lovable's credits meter app edits. Neither is dramatically cheaper for typical use, so let the workflow decide.",
      },
    ],
    specRows: [
      { label: "UI generation", a: "Good, app-ready", b: "Best-in-class", winner: "b" },
      { label: "Full-stack app", a: "Complete app", b: "UI-first", winner: "a" },
      { label: "Backend", a: "Built in (Supabase)", b: "Limited / newer", winner: "a" },
      { label: "Code output", a: "Whole app + GitHub", b: "Clean paste-in components", winner: "b" },
      { label: "Beginner-friendly", a: "Designed for non-devs", b: "Developer-oriented", winner: "a" },
      { label: "Ecosystem", a: "React + Supabase", b: "Next.js + Vercel + shadcn", winner: "tie" },
      { label: "Deploy", a: "One-click + custom domain", b: "Vercel deploy", winner: "tie" },
      { label: "Pricing from", a: "Free, then ~$25/mo", b: "Free, then ~$20/mo", winner: "tie" },
    ],
    faqs: [
      {
        q: "Can v0 build a full app?",
        a: "It's grown toward full-stack workflows, but UI is where it's strongest by a distance. For a complete product with real backend logic, Lovable does more out of the box.",
      },
      {
        q: "Is Lovable's UI as good as v0's?",
        a: "v0 has the edge on pure UI quality and clean, paste-ready components. Lovable's advantage is that its UI arrives already wired into a working, deployable app.",
      },
      {
        q: "Should I use them together?",
        a: "You can. A common pattern is designing standout screens or components in v0 and building the surrounding full-stack app in Lovable.",
      },
    ],
  },

  "lovable-vs-base44": {
    slug: "lovable-vs-base44",
    a: "lovable",
    b: "base44",
    title: "Lovable vs Base44",
    updated: "2026-06-22",
    intro:
      "Lovable and Base44 are the two most all-in-one builders here — both include a backend so you can ship without wiring up infrastructure. The difference is philosophy: Lovable gives you a polished React app you can export to GitHub and keep developing; Base44 keeps things maximally simple and managed, trading some ownership for never seeing the plumbing.",
    pickSlug: "lovable",
    pickReason:
      "Lovable is our overall pick for its more polished output and real code ownership via GitHub. Choose Base44 if absolute simplicity matters more than control — especially for internal tools you never intend to take off-platform.",
    dimensions: [
      {
        heading: "App polish",
        body: "Lovable's output tends to feel more finished and production-shaped. Base44 prioritises getting a working, data-backed app in front of you fast, which is its own kind of win for internal tools and quick prototypes.",
      },
      {
        heading: "Backend & simplicity",
        body: "Both bundle the backend. Base44 leans furthest into 'don't think about it' — database and auth are simply there. Lovable's Supabase backend is similarly hands-off but more inspectable when you need to dig in.",
      },
      {
        heading: "Code ownership & export",
        body: "This is where Lovable pulls ahead: two-way GitHub sync means you can take the code and keep going elsewhere. Base44's export and self-hosting are more limited — fine if you'll stay on-platform, a real consideration if you won't.",
      },
      {
        heading: "Backing & longevity",
        body: "Base44 is backed by Wix since 2025, which brings resources and distribution. Lovable has strong momentum and a large community. Neither feels like a risky bet on this front.",
      },
      {
        heading: "Pricing",
        body: "Both start free and around $20/mo, with costs scaling by usage. Check current limits before committing — both iterate on pricing frequently.",
      },
    ],
    specRows: [
      { label: "App polish", a: "More production-shaped", b: "Fast and functional", winner: "a" },
      { label: "Backend", a: "Built in (Supabase)", b: "Built in (managed)", winner: "tie" },
      { label: "Code export", a: "Two-way GitHub sync", b: "Limited export", winner: "a" },
      { label: "Simplicity", a: "Beginner-friendly", b: "Maximally simple", winner: "b" },
      { label: "Stack", a: "React + Vite", b: "Managed / proprietary", winner: "a" },
      { label: "Backing", a: "Independent, big community", b: "Backed by Wix (2025)", winner: "tie" },
      { label: "Deploy", a: "One-click + custom domain", b: "Managed hosting", winner: "a" },
      { label: "Pricing from", a: "Free, then ~$25/mo", b: "Free, then ~$20/mo", winner: "tie" },
    ],
    faqs: [
      {
        q: "Which is simpler for non-developers?",
        a: "Both are approachable. Base44 pushes simplicity furthest by hiding the backend entirely; Lovable is close behind and gives you more to grow into, including real code.",
      },
      {
        q: "Can I export my app from each?",
        a: "Lovable offers two-way GitHub sync, so you can take the code with you. Base44's export is more limited, which matters if you expect to leave the platform later.",
      },
      {
        q: "Is Base44 owned by Wix?",
        a: "Yes — Base44 was acquired by Wix in 2025. It still operates as its own AI app builder, now with Wix's resources behind it.",
      },
    ],
  },

  "cursor-vs-windsurf": {
    slug: "cursor-vs-windsurf",
    a: "cursor",
    b: "windsurf",
    title: "Cursor vs Windsurf",
    updated: "2026-06-24",
    intro:
      "Cursor and Windsurf are the two leading AI-native code editors, and for most developers the real choice comes down to these two. Cursor has the larger community and mindshare; Windsurf (formerly Codeium) counters with a more generous free tier, lower pricing and a flow-focused agent. They're close enough that you should try both — but here's how they differ.",
    pickSlug: "cursor",
    pickReason:
      "We give Cursor a slight edge for its momentum, ecosystem and the maturity of its agent — it's the safe default. But Windsurf is the better value, with a more generous free tier and lower price, and many developers prefer its feel. Try both; the gap is small and personal.",
    dimensions: [
      {
        heading: "The agent",
        body: "Both go well beyond autocomplete with agents that plan and apply multi-file changes. Cursor's is the most widely used and battle-tested; Windsurf's Cascade is praised for keeping whole-codebase context smoothly. In practice they trade blows.",
      },
      {
        heading: "Autocomplete & editing",
        body: "Inline completion is excellent on both — Windsurf inherits Codeium's strong autocomplete, and Cursor's next-edit prediction is superb. You won't feel short-changed either way.",
      },
      {
        heading: "Free tier & pricing",
        body: "This is Windsurf's clearest win: a notably generous free tier and a lower entry price (around $15/mo vs $20/mo). For individuals, that value adds up.",
      },
      {
        heading: "Ecosystem & momentum",
        body: "Cursor has the larger community, more shared knowledge and louder momentum, which matters when you're searching for help or tips. Windsurf is growing fast but is the smaller of the two.",
      },
    ],
    specRows: [
      { label: "Editor base", a: "VS Code fork", b: "VS Code fork", winner: "tie" },
      { label: "Agent", a: "Mature, widely used", b: "Cascade, strong context", winner: "tie" },
      { label: "Autocomplete", a: "Excellent", b: "Excellent (Codeium roots)", winner: "tie" },
      { label: "Free tier", a: "Limited", b: "Generous", winner: "b" },
      { label: "Entry price", a: "~$20/mo", b: "~$15/mo", winner: "b" },
      { label: "Ecosystem", a: "Largest", b: "Growing", winner: "a" },
      { label: "Codebase context", a: "Strong", b: "Strong (whole-codebase)", winner: "tie" },
      { label: "Pricing from", a: "Free, then ~$20/mo", b: "Free, then ~$15/mo", winner: "b" },
    ],
    faqs: [
      {
        q: "Is Windsurf cheaper than Cursor?",
        a: "Generally yes — Windsurf's entry plan is around $15/mo versus Cursor's $20/mo, and its free tier is more generous. Confirm current pricing on each site.",
      },
      {
        q: "Which has the better agent?",
        a: "It's close and changes often. Cursor's agent is the most widely used; Windsurf's Cascade is loved for context retention. Try the same task in both and judge on feel.",
      },
      {
        q: "Can I use both?",
        a: "Yes — both are VS Code forks, so you can install each and switch. Many developers trial both for a week before settling on one.",
      },
    ],
  },

  "lovable-vs-cursor": {
    slug: "lovable-vs-cursor",
    a: "lovable",
    b: "cursor",
    title: "Lovable vs Cursor",
    updated: "2026-06-24",
    intro:
      "This compares two different philosophies. Lovable builds a working full-stack app from a description — ideal if you don't want to write code. Cursor is an AI code editor that makes developers dramatically faster — ideal if you do. The right answer depends almost entirely on whether you write code.",
    pickSlug: "lovable",
    pickReason:
      "If you're a non-developer who wants a working product, Lovable is the answer — it's our top-rated app builder. If you're a developer who wants to build and own the code faster, Cursor is the better tool. They're not really rivals: a great workflow is to prototype in Lovable, then continue in Cursor.",
    dimensions: [
      {
        heading: "What they are",
        body: "Lovable generates a complete, deployable app from prompts. Cursor is an editor that helps you write code faster. One removes coding; the other supercharges it.",
      },
      {
        heading: "Who should use each",
        body: "Non-developers and founders who want a result should reach for Lovable. Professional developers who want speed and full control should reach for Cursor. Your job, not the tools, decides this one.",
      },
      {
        heading: "Code ownership",
        body: "Both let you own the code — Lovable via GitHub sync, Cursor because you're literally writing it. Cursor gives the most direct control; Lovable gives the fastest start.",
      },
      {
        heading: "Better together",
        body: "These tools complement each other beautifully: prototype and scaffold an app in Lovable, then pull it into Cursor to add the bespoke logic and polish that need real code.",
      },
    ],
    specRows: [
      { label: "Type", a: "AI app builder", b: "AI code editor", winner: "tie" },
      { label: "Coding required", a: "None", b: "Yes — you write code", winner: "tie" },
      { label: "Output", a: "Working full-stack app", b: "Faster hand-written code", winner: "tie" },
      { label: "Best audience", a: "Non-devs, founders", b: "Professional developers", winner: "tie" },
      { label: "Backend", a: "Built in (Supabase)", b: "Whatever you build", winner: "tie" },
      { label: "Control of code", a: "GitHub sync", b: "Full, always", winner: "b" },
      { label: "Speed to first app", a: "Minutes from a prompt", b: "Depends on you", winner: "a" },
      { label: "Learning curve", a: "Low", b: "Developer-level", winner: "a" },
    ],
    faqs: [
      {
        q: "Lovable or Cursor for a beginner?",
        a: "Lovable. It needs no coding and produces a working app from a description. Cursor is a professional developer's editor and assumes you write code.",
      },
      {
        q: "Can I use them together?",
        a: "Absolutely — it's a great combo. Prototype fast in Lovable, then take the code into Cursor to extend and maintain it.",
      },
      {
        q: "Is Cursor a no-code tool?",
        a: "No. Cursor is an AI-powered code editor for developers. If you want no-code, Lovable (or another app builder) is what you're after.",
      },
    ],
  },

  "bolt-vs-v0": {
    slug: "bolt-vs-v0",
    a: "bolt",
    b: "v0",
    title: "Bolt.new vs v0",
    updated: "2026-06-23",
    intro:
      "These two get compared a lot, but they do different jobs. Bolt.new runs a real in-browser dev environment and builds runnable apps across any framework. v0 generates best-in-class UI you paste into a project. If you want a complete app you can run, Bolt; if you want beautiful components for a codebase you already have, v0.",
    pickSlug: "bolt",
    pickReason:
      "For building and running a whole app from scratch, Bolt is the more complete tool — real environment, any framework, full code. Reach for v0 when the interface is the hard part and you'll wire up everything around it yourself. Many developers use both: v0 for standout screens, Bolt (or their own editor) for the app.",
    dimensions: [
      {
        heading: "What each is for",
        body: "Bolt is an app builder with a real runtime — it scaffolds, installs packages and runs a server. v0 is a UI generator — it produces components, not a running application. Knowing which problem you have answers most of this comparison.",
      },
      {
        heading: "Output quality",
        body: "v0's UI is in a class of its own — clean, idiomatic React with Tailwind and shadcn/ui. Bolt's output is broader (a whole app) and more variable, excellent with clear direction.",
      },
      {
        heading: "Frameworks & flexibility",
        body: "Bolt is framework-agnostic thanks to its Node environment. v0 centres on React/Next.js and shadcn — superb if you live there, less relevant if you don't.",
      },
      {
        heading: "Code ownership",
        body: "Bolt gives you a full project you can run and export. v0 gives you components to paste into your own codebase. Both leave you owning real code, in different shapes.",
      },
      {
        heading: "Pricing",
        body: "Both start free and around $20/mo. Bolt meters tokens, which can move fast on long sessions; v0 meters generations. Neither is dramatically cheaper for typical use.",
      },
    ],
    specRows: [
      { label: "Output", a: "Runnable full app", b: "Polished UI components", winner: "tie" },
      { label: "UI quality", a: "Good", b: "Best-in-class", winner: "b" },
      { label: "Frameworks", a: "Any (Node env)", b: "React / Next + shadcn", winner: "a" },
      { label: "Runs in browser", a: "Yes, real env", b: "Preview only", winner: "a" },
      { label: "Code you own", a: "Full project", b: "Paste-in components", winner: "a" },
      { label: "Backend", a: "Bring your own", b: "UI-first", winner: "tie" },
      { label: "Deploy", a: "Netlify", b: "Vercel", winner: "tie" },
      { label: "Pricing from", a: "Free, then ~$20/mo", b: "Free, then ~$20/mo", winner: "tie" },
    ],
    faqs: [
      {
        q: "Bolt or v0 for a full app?",
        a: "Bolt. It builds and runs a complete project. v0 produces UI components, so you'd still need to assemble them into an app yourself.",
      },
      {
        q: "Which has better UI?",
        a: "v0, clearly — that's its specialty. Bolt's UI is fine, but v0's components are closer to shippable out of the box.",
      },
      {
        q: "Can I use them together?",
        a: "Yes, and many do: design standout screens in v0, then build the surrounding app in Bolt or your own editor.",
      },
    ],
  },

  "framer-vs-webflow": {
    slug: "framer-vs-webflow",
    a: "framer",
    b: "webflow",
    title: "Framer vs Webflow",
    updated: "2026-06-23",
    intro:
      "The two leading visual website builders, pulling in different directions. Framer is faster, more design-forward and AI-native — you can prompt a site into existence and refine it. Webflow is deeper and more powerful, with a serious CMS and precise control, but a steeper learning curve. For most marketing sites Framer wins on speed; for complex, content-heavy sites Webflow has more headroom.",
    pickSlug: "framer",
    pickReason:
      "For the majority of marketing sites, portfolios and landing pages, Framer is our pick — it's faster, the AI start is genuinely useful, and the output is beautiful. Choose Webflow when you need a powerful CMS, intricate interactions, or the deepest possible control, and you're willing to invest in learning it.",
    dimensions: [
      {
        heading: "Speed to launch",
        body: "Framer gets you to a polished, live site fastest, especially with its AI generation. Webflow rewards time spent learning it with control, but that learning is real and up front.",
      },
      {
        heading: "Design control",
        body: "Both produce production-grade sites. Webflow exposes more of the underlying web and gives the most granular control; Framer trades a little of that for a smoother, more guided experience.",
      },
      {
        heading: "CMS & scale",
        body: "Webflow's CMS and structured content are more powerful for large, content-heavy sites. Framer's CMS is capable and plenty for most marketing sites and portfolios.",
      },
      {
        heading: "Learning curve",
        body: "This is the deciding factor for many. Framer is approachable; Webflow has the steepest curve of the website builders we cover. Match it to how much you want to learn.",
      },
      {
        heading: "Pricing",
        body: "Both have free tiers; Framer starts a little cheaper per site. Costs scale with pages, CMS and traffic on each — check current plans before committing.",
      },
    ],
    specRows: [
      { label: "AI generation", a: "Native, strong", b: "Add-on", winner: "a" },
      { label: "Design control", a: "Excellent", b: "Best-in-class", winner: "b" },
      { label: "Learning curve", a: "Gentle", b: "Steep", winner: "a" },
      { label: "CMS & scale", a: "Capable", b: "More powerful", winner: "b" },
      { label: "Animations", a: "Built-in, easy", b: "Powerful, manual", winner: "a" },
      { label: "Speed to launch", a: "Fast", b: "Slower", winner: "a" },
      { label: "Ecosystem", a: "Growing", b: "Large, mature", winner: "b" },
      { label: "Pricing from", a: "Free, then ~$10/mo", b: "Free, then ~$14/mo", winner: "a" },
    ],
    faqs: [
      {
        q: "Framer or Webflow for a marketing site?",
        a: "For most marketing sites, Framer — it's faster and the AI start helps. Pick Webflow if you need a powerful CMS or very intricate control and will invest in learning it.",
      },
      {
        q: "Which is easier to learn?",
        a: "Framer, by a clear margin. Webflow is the most capable but has the steepest learning curve of the website builders we cover.",
      },
      {
        q: "Which scales better for big sites?",
        a: "Webflow, thanks to its deeper CMS and structured content. Framer is plenty for most sites but Webflow has more headroom at the top end.",
      },
    ],
  },

  "lovable-vs-replit": {
    slug: "lovable-vs-replit",
    a: "lovable",
    b: "replit",
    title: "Lovable vs Replit",
    updated: "2026-06-23",
    intro:
      "Both take you from an idea to a deployed app, but from opposite ends. Lovable is prompt-to-app for non-developers on a cohesive fixed stack. Replit pairs an AI agent with a complete cloud IDE for people who want the whole environment — and the code — at their fingertips. Your comfort with code decides this one.",
    pickSlug: "lovable",
    pickReason:
      "For non-developers who want a polished, full-stack app from a description, Lovable is the pick — it's our top-rated app builder and hides the plumbing well. Choose Replit if you want the AI agent plus a real IDE, hosting and a database in one place, and you're happy to work closer to the code.",
    dimensions: [
      {
        heading: "Who it's for",
        body: "Lovable targets non-technical builders and founders; Replit targets developers and serious learners who want the full environment. Both can serve the other audience, but they're optimised differently.",
      },
      {
        heading: "Environment & code",
        body: "Lovable abstracts the environment away and syncs code to GitHub. Replit gives you a complete cloud IDE — editor, terminal, packages — so you're closer to the metal throughout.",
      },
      {
        heading: "Stack & flexibility",
        body: "Lovable commits to React + Vite + Supabase, which is why its output is so cohesive. Replit will build in almost anything, trading that coherence for flexibility.",
      },
      {
        heading: "Hosting & backend",
        body: "Lovable includes a Supabase backend and one-click deploy with custom domains. Replit has built-in hosting and databases too, but you assemble more of the backend yourself.",
      },
      {
        heading: "Pricing",
        body: "Both start free and around $20–25/mo. Replit's agent usage is metered and can be harder to predict on big builds; Lovable's credits reward saving prompts for real logic.",
      },
    ],
    specRows: [
      { label: "Approach", a: "Prompt-to-app", b: "Agent + cloud IDE", winner: "tie" },
      { label: "For non-devs", a: "Yes", b: "Partly", winner: "a" },
      { label: "Full IDE", a: "No", b: "Yes", winner: "b" },
      { label: "Stack", a: "React + Supabase", b: "Almost anything", winner: "b" },
      { label: "Backend", a: "Built in", b: "Build more yourself", winner: "a" },
      { label: "Hosting", a: "One-click + domain", b: "Built-in hosting", winner: "tie" },
      { label: "Code access", a: "GitHub sync", b: "Full IDE access", winner: "b" },
      { label: "Pricing from", a: "Free, then ~$25/mo", b: "Free, then ~$20/mo", winner: "tie" },
    ],
    faqs: [
      {
        q: "Lovable or Replit for a beginner?",
        a: "Lovable. Its conversational, full-stack flow needs no coding. Replit is friendlier to people who want to see and edit the code, even if its agent does a lot of the work.",
      },
      {
        q: "Which gives me more control?",
        a: "Replit — you get a complete IDE and work close to the code throughout. Lovable also lets you own the code via GitHub, but it's fixed to React and Supabase.",
      },
      {
        q: "Can both host my app?",
        a: "Yes. Lovable offers one-click deploy with custom domains; Replit has built-in hosting alongside its IDE. Either can take you from build to live.",
      },
    ],
  },

  "bubble-vs-base44": {
    slug: "bubble-vs-base44",
    a: "bubble",
    b: "base44",
    title: "Bubble vs Base44",
    updated: "2026-06-23",
    intro:
      "Two no-code app builders with very different philosophies. Bubble is the powerful, mature platform for genuinely complex apps — with a real learning curve to match. Base44 is the newer, AI-first, batteries-included builder that trades some depth for genuine simplicity. Pick on how complex your app is, and how much you want to learn.",
    pickSlug: "base44",
    pickReason:
      "For most people building a straightforward, data-backed app, Base44's AI-first simplicity gets you there faster, which is why we rate it a touch higher. Choose Bubble when your app is genuinely complex — heavy workflows, intricate logic, scale — and you're prepared to learn a deep, capable platform to get there.",
    dimensions: [
      {
        heading: "Power vs simplicity",
        body: "Bubble has the higher ceiling: it can build complex, logic-heavy apps that simpler tools can't. Base44 deliberately keeps things simple, which is exactly what most non-developers want.",
      },
      {
        heading: "AI-first vs visual programming",
        body: "Base44 is built around AI generation from the start. Bubble's AI features are added on top of its visual builder, which remains the core, more hands-on experience.",
      },
      {
        heading: "Backend & setup",
        body: "Both bundle the backend, so there's nothing external to wire up. Base44 hides it most completely; Bubble exposes more of the data and logic for you to shape.",
      },
      {
        heading: "Learning curve",
        body: "Base44 is fast to a result. Bubble asks for real investment — it's closer to visual programming than prompting — and pays it back in capability.",
      },
      {
        heading: "Ecosystem & backing",
        body: "Bubble has a large, mature ecosystem and community. Base44 is younger but now backed by Wix, which adds distribution and staying power.",
      },
    ],
    specRows: [
      { label: "Complexity ceiling", a: "Very high", b: "Moderate", winner: "a" },
      { label: "Ease of start", a: "Steeper", b: "Very easy", winner: "b" },
      { label: "AI-first", a: "Added on", b: "Core", winner: "b" },
      { label: "Backend", a: "Built in", b: "Built in", winner: "tie" },
      { label: "Ecosystem", a: "Large, mature", b: "Younger", winner: "a" },
      { label: "Backing", a: "Independent", b: "Wix (2025)", winner: "tie" },
      { label: "Best for", a: "Complex apps", b: "Simple apps, fast", winner: "tie" },
      { label: "Pricing from", a: "Free, then ~$32/mo", b: "Free, then ~$20/mo", winner: "b" },
    ],
    faqs: [
      {
        q: "Bubble or Base44 for a beginner?",
        a: "Base44 — it's AI-first and gets you to a working app fastest. Bubble is more capable but expects you to learn a deeper, more complex platform.",
      },
      {
        q: "Which builds more complex apps?",
        a: "Bubble, comfortably. Its workflows and logic handle genuinely complex, data-heavy products that Base44's simpler model isn't built for.",
      },
      {
        q: "Is Base44 really AI-first?",
        a: "Yes — generating and editing apps with AI is its core flow, whereas Bubble adds AI on top of an established visual builder.",
      },
    ],
  },
};

export function getComparison(slug: string): Comparison | undefined {
  return comparisons[slug];
}

export const comparisonSlugs = Object.keys(comparisons);
