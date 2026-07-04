import type { ComponentType } from "react";

export type PricingTier = { name: string; price: string; unlocks: string };
export type Faq = { q: string; a: string };

export type ReviewMeta = {
  /** Matches the tool slug. */
  slug: string;
  /** ISO date the review was last reviewed/updated. */
  updated: string;
  /** Short, scannable verdict shown in the hero. */
  tldr: string;
  /** Summarised pricing — always shown with a "verify current pricing" caveat. */
  pricingTiers: PricingTier[];
  bestFor: string[];
  notIdealFor: string[];
  faqs: Faq[];
};

export const reviewsMeta: Record<string, ReviewMeta> = {
  lovable: {
    slug: "lovable",
    updated: "2026-06-22",
    tldr: "Lovable turns a plain-language description into a working, full-stack web app — React front-end, Supabase back-end, deploy and GitHub sync included. For non-technical founders shipping an MVP, it's the most cohesive prompt-to-app tool we've tested. Power users on unusual stacks will feel the guardrails.",
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        unlocks:
          "A limited number of daily AI edits, public projects and the full editor — enough to try the workflow end to end.",
      },
      {
        name: "Pro",
        price: "~$25/mo",
        unlocks:
          "A monthly credit bundle, private projects, custom domains and higher limits. The tier most solo builders actually need.",
      },
      {
        name: "Business",
        price: "~$50/mo",
        unlocks:
          "More seats and credits, team collaboration and centralised billing for small teams shipping together.",
      },
      {
        name: "Enterprise",
        price: "Custom",
        unlocks:
          "SSO, security review and dedicated support for larger organisations.",
      },
    ],
    bestFor: [
      "Non-technical founders validating an idea fast",
      "Designers who want a real, deployable app from a prompt",
      "Teams prototyping a full-stack MVP before committing engineering time",
      "Builders happy on a React + Supabase stack",
    ],
    notIdealFor: [
      "Teams committed to a non-React framework or a custom backend",
      "Highly bespoke logic that needs fine-grained code control",
      "Projects with strict self-hosting or data-residency requirements",
    ],
    faqs: [
      {
        q: "Is Lovable free?",
        a: "There's a free tier with a limited number of daily AI edits, which is enough to try the workflow. Building and shipping a real project usually means the Pro plan (around $25/mo). Check Lovable's pricing page for current limits.",
      },
      {
        q: "Does Lovable produce real code I can own?",
        a: "Yes — Lovable generates a real React/Vite app with a Supabase backend and offers two-way GitHub sync, so you can pull the code into your own repository and keep developing outside Lovable.",
      },
      {
        q: "Can I deploy with a custom domain?",
        a: "Yes. Lovable deploys with one click and supports custom domains on paid plans, so you can ship to your own URL without setting up separate hosting.",
      },
      {
        q: "Do I need to know how to code?",
        a: "No. The core flow is conversational and a visual edit mode handles small UI tweaks. Knowing some React or Supabase helps when you hit advanced requirements, but it isn't required to get a working app.",
      },
    ],
  },

  bolt: {
    slug: "bolt",
    updated: "2026-06-18",
    tldr: "Bolt.new runs a full Node dev environment in your browser and lets AI build across almost any framework. It's the most flexible browser builder for developers who want to own the code — but the token meter runs fast, and non-developers can get stranded in error loops.",
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        unlocks:
          "A daily token allowance to try the in-browser builder and ship small experiments.",
      },
      {
        name: "Pro",
        price: "~$20/mo",
        unlocks:
          "A monthly token bundle, private projects and higher limits — the entry point for regular building.",
      },
      {
        name: "Pro (higher tiers)",
        price: "~$50–$200/mo",
        unlocks:
          "Progressively larger token bundles for heavy, iteration-intensive use.",
      },
      {
        name: "Teams",
        price: "~$30/user/mo",
        unlocks: "Shared workspace, collaboration and centralised billing.",
      },
    ],
    bestFor: [
      "Developers who want framework choice, not one fixed stack",
      "People who want to read, edit and own the generated code",
      "Fast prototypes that need real npm packages and a running server",
      "Shipping straight to Netlify from the editor",
    ],
    notIdealFor: [
      "Non-developers who want full hand-holding",
      "Budget-sensitive users on long, iteration-heavy sessions",
      "Teams that need a built-in database and auth out of the box",
    ],
    faqs: [
      {
        q: "Why does Bolt use tokens so quickly?",
        a: "Bolt sends a lot of context to the model on each step, and error-fix loops can compound that. Plan your prompts, lean on smaller edits, and watch the meter on long sessions. Check Bolt's pricing for current token allowances.",
      },
      {
        q: "Which frameworks does Bolt support?",
        a: "Because it runs a real Node environment via WebContainers, Bolt is framework-agnostic — React, Next.js, Vite, Astro, Svelte and more, with npm packages installed in the browser.",
      },
      {
        q: "Can I deploy from Bolt?",
        a: "Yes — Bolt deploys to Netlify directly from the editor, and you can also take the code elsewhere since you have full access to it.",
      },
    ],
  },

  v0: {
    slug: "v0",
    updated: "2026-06-16",
    tldr: "v0 is the strongest generative-UI tool going: describe a screen and get clean, idiomatic React/Next.js with Tailwind and shadcn/ui you can paste straight into a project. It's expanding into full-stack, but its centre of gravity — and its real advantage — is front-end.",
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        unlocks:
          "A monthly credit allowance to generate UI and try the workflow.",
      },
      {
        name: "Premium",
        price: "~$20/mo",
        unlocks:
          "A much larger credit budget, faster generations and private work.",
      },
      {
        name: "Team",
        price: "~$30/user/mo",
        unlocks: "Shared credits, collaboration and centralised billing.",
      },
      {
        name: "Enterprise",
        price: "Custom",
        unlocks: "SSO, security and support for larger organisations.",
      },
    ],
    bestFor: [
      "Front-end developers generating polished UI fast",
      "Teams already on Next.js, Tailwind and shadcn/ui",
      "Turning a screenshot or description into production components",
      "Building out a design system's components quickly",
    ],
    notIdealFor: [
      "People who want a no-code full app without touching code",
      "Stacks outside the React / Next.js ecosystem",
      "Backend-heavy apps where the UI is the easy part",
    ],
    faqs: [
      {
        q: "Is v0 just for UI?",
        a: "UI is where it's strongest by a distance, producing clean React/Tailwind/shadcn components. It has grown toward full-stack workflows, but if you need a complete backend we'd still pair it with a dedicated tool.",
      },
      {
        q: "Is the code any good?",
        a: "Yes — that's v0's standout. Output is idiomatic, readable React you can drop into a real project rather than a black box you have to wrestle with.",
      },
      {
        q: "Do I need to use Vercel?",
        a: "It's built by Vercel and integrates tightly with Next.js and Vercel deploys, but the components themselves are standard React you can use anywhere.",
      },
    ],
  },

  base44: {
    slug: "base44",
    updated: "2026-06-14",
    tldr: "Base44 is the most batteries-included builder here: database, auth and backend are built in, so non-developers can ship a working, data-backed app without wiring up infrastructure. You trade code ownership and flexibility for genuine simplicity — and it's now backed by Wix.",
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        unlocks:
          "A limited monthly message allowance to build and test a small app.",
      },
      {
        name: "Builder",
        price: "~$20/mo",
        unlocks:
          "More messages, private apps and the headroom for a real project.",
      },
      {
        name: "Pro",
        price: "~$50/mo",
        unlocks: "Higher limits and team features for more serious use.",
      },
    ],
    bestFor: [
      "Non-developers building internal tools",
      "Simple SaaS and CRUD apps that need data and auth",
      "People who never want to see a backend",
      "Fast, throwaway prototypes for stakeholders",
    ],
    notIdealFor: [
      "Teams that need code export or self-hosting",
      "Complex, highly custom application logic",
      "Anyone who wants a large ecosystem and community",
    ],
    faqs: [
      {
        q: "What makes Base44 different?",
        a: "It bundles the backend — database, authentication and APIs — into the builder itself, so there's nothing external to set up. That's the whole appeal for non-developers.",
      },
      {
        q: "Is Base44 part of Wix?",
        a: "Base44 was acquired by Wix in 2025, which adds distribution and longevity. It still runs as its own AI app builder.",
      },
      {
        q: "Can I export my app?",
        a: "Export and self-hosting are more limited than developer-first tools like Bolt. You're trading some control for not having to manage infrastructure, so check current export options if ownership matters to you.",
      },
    ],
  },

  replit: {
    slug: "replit",
    updated: "2026-06-15",
    tldr: "Replit pairs an AI agent with a full cloud IDE: it builds your app from a prompt, then lets you run, edit and host it without leaving the browser. It's the best fit when you want the whole environment — not just code generation — though agent costs can be unpredictable.",
    pricingTiers: [
      {
        name: "Free (Starter)",
        price: "$0",
        unlocks:
          "Public projects, the full IDE and limited AI agent access to try the workflow.",
      },
      {
        name: "Core",
        price: "~$20/mo",
        unlocks:
          "Much more agent usage, private projects, more compute and the credits most solo builders need.",
      },
      {
        name: "Teams",
        price: "~$35/user/mo",
        unlocks: "Shared workspaces, collaboration and centralised billing.",
      },
      {
        name: "Enterprise",
        price: "Custom",
        unlocks: "SSO, security and dedicated support for larger organisations.",
      },
    ],
    bestFor: [
      "Developers who want an AI agent plus a real cloud IDE",
      "Learners who want to see and edit the actual code",
      "Prototypes that need hosting and a database immediately",
      "Teams collaborating in one shared environment",
    ],
    notIdealFor: [
      "People who want a pure, no-code prompt-to-app flow",
      "Budget-sensitive users wary of usage-based agent pricing",
      "Offline or strictly local-first workflows",
    ],
    faqs: [
      {
        q: "What is Replit Agent?",
        a: "Replit Agent is the AI that builds and edits apps for you from a prompt, working inside Replit's cloud IDE so you can run, debug and host the result in the same place.",
      },
      {
        q: "Is Replit free?",
        a: "There's a free tier with the full IDE and limited agent access. Real agent-driven building generally needs the Core plan (around $20/mo). Check Replit's pricing for current usage limits.",
      },
      {
        q: "Can I host my app on Replit?",
        a: "Yes. Hosting, databases and secrets are built in, so you can deploy from the same environment you built in — one of the main reasons to choose Replit over a generation-only tool.",
      },
    ],
  },

  framer: {
    slug: "framer",
    updated: "2026-06-12",
    tldr: "Framer is the best AI website builder for design quality — describe a site and get a polished, animated, responsive result you can fine-tune to the pixel. It's built for marketing sites and landing pages, not data-backed applications.",
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        unlocks: "Build and publish on a Framer subdomain to try it fully.",
      },
      {
        name: "Mini",
        price: "~$5/mo",
        unlocks: "A custom domain for a small one- or two-page site.",
      },
      {
        name: "Basic",
        price: "~$15/mo",
        unlocks: "More pages and the CMS for a real marketing site.",
      },
      {
        name: "Pro",
        price: "~$30/mo",
        unlocks: "Higher page and CMS limits for larger sites.",
      },
    ],
    bestFor: [
      "Designers and marketers who want a polished site without code",
      "Landing pages, portfolios and product marketing sites",
      "Animation- and design-heavy pages",
      "Shipping fast to a custom domain",
    ],
    notIdealFor: [
      "Full applications with real backend logic",
      "Complex, data-driven products",
      "Teams that need to export and self-host code",
    ],
    faqs: [
      {
        q: "Can Framer build a web app?",
        a: "Framer builds websites — beautifully — but not full data-backed applications. For a real app with accounts and a database, use a prompt-to-app builder like Lovable instead.",
      },
      {
        q: "Is Framer good for landing pages?",
        a: "It's one of the best tools available for landing pages and marketing sites, combining AI generation with genuine designer-grade control and built-in animations.",
      },
      {
        q: "How much does Framer cost?",
        a: "There's a free tier on a Framer subdomain; paid plans start around $5/mo per site and rise with pages and CMS needs. Confirm current pricing on Framer's site.",
      },
    ],
  },

  webflow: {
    slug: "webflow",
    updated: "2026-06-10",
    tldr: "Webflow is the most powerful visual web builder, now with AI features layered on. It gives production-grade control over professional marketing sites — but it's closer to real web development than a prompt-and-go tool, with a learning curve to match.",
    pricingTiers: [
      {
        name: "Free (Staging)",
        price: "$0",
        unlocks: "Build and preview on a webflow.io subdomain.",
      },
      {
        name: "Basic",
        price: "~$14/mo",
        unlocks: "A custom domain for a static marketing site.",
      },
      {
        name: "CMS",
        price: "~$23/mo",
        unlocks: "The CMS and content collections for a dynamic site.",
      },
      {
        name: "Business",
        price: "~$39/mo",
        unlocks: "Higher traffic and form limits for busy sites.",
      },
    ],
    bestFor: [
      "Agencies and teams building professional marketing sites",
      "Projects that need deep visual control and a real CMS",
      "Designers who want production-grade output",
      "Sites where polish and performance matter",
    ],
    notIdealFor: [
      "People who want a quick prompt-to-app result",
      "Beginners who want maximum hand-holding",
      "Full data-driven applications with custom logic",
    ],
    faqs: [
      {
        q: "Does Webflow have AI?",
        a: "Yes — Webflow has added AI features for content and layout, but they sit on top of its visual builder rather than replacing it. The core experience is still hands-on visual development.",
      },
      {
        q: "Is Webflow hard to learn?",
        a: "It has the steepest learning curve of the tools we cover because it exposes real web concepts (the box model, classes, CMS). The payoff is precise, production-grade control.",
      },
      {
        q: "Webflow or a prompt-to-app builder?",
        a: "For polished marketing sites with deep control, Webflow. For a full application from a description, a prompt-to-app tool like Lovable will get you there faster.",
      },
    ],
  },

  bubble: {
    slug: "bubble",
    updated: "2026-06-08",
    tldr: "Bubble is the most capable no-code platform for building genuinely complex, data-driven web apps — and AI now helps scaffold and edit them. The power is real, but so is the learning curve: this is visual programming, not a quick prompt.",
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        unlocks: "Learn and build a full app on a Bubble subdomain.",
      },
      {
        name: "Starter",
        price: "~$32/mo",
        unlocks: "A custom domain and the capacity for a small live app.",
      },
      {
        name: "Growth",
        price: "~$134/mo",
        unlocks: "More workload and capacity for a scaling product.",
      },
      {
        name: "Team",
        price: "~$399/mo",
        unlocks: "Higher capacity and collaboration for larger teams.",
      },
    ],
    bestFor: [
      "Non-developers building genuinely complex web apps",
      "Real SaaS, marketplaces and internal tools",
      "Apps with heavy workflows and data relationships",
      "Founders who want depth over speed",
    ],
    notIdealFor: [
      "People who want a fast prompt-to-app result",
      "Simple landing pages or marketing sites",
      "Teams worried about cost as usage scales",
    ],
    faqs: [
      {
        q: "Can Bubble build a real SaaS?",
        a: "Yes — Bubble is used to run real, revenue-generating SaaS products. It handles databases, workflows and logic that most prompt-to-app tools can't, at the cost of a steeper learning curve.",
      },
      {
        q: "Is Bubble actually no-code?",
        a: "It's no-code in that you don't write traditional code, but it's closer to visual programming: you build logic and workflows visually, which takes real learning.",
      },
      {
        q: "Does Bubble have AI?",
        a: "Bubble has added AI features to help scaffold and edit apps, but the platform's core remains its visual builder rather than prompt-driven generation.",
      },
    ],
  },

  create: {
    slug: "create",
    updated: "2026-06-06",
    tldr: "Create turns plain-language prompts into working apps and sites with a friendly, fast workflow and built-in integrations. It's a great way to get from a written idea to a shareable prototype — best for simpler projects, with a lighter ecosystem than the big names.",
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        unlocks: "A limited allowance to build and try the prompt-to-app flow.",
      },
      {
        name: "Pro",
        price: "~$19/mo",
        unlocks:
          "More usage, private projects and the headroom for a real build.",
      },
      {
        name: "Higher tiers",
        price: "~$49+/mo",
        unlocks: "Larger usage allowances for heavier, ongoing building.",
      },
    ],
    bestFor: [
      "Non-developers who want the fastest path from idea to app",
      "Quick prototypes and simple internal tools",
      "Validating an idea before investing more",
      "People who like a friendly, guided workflow",
    ],
    notIdealFor: [
      "Complex, highly custom application logic",
      "Teams that need depth, control or code export",
      "Mission-critical apps that must scale hard",
    ],
    faqs: [
      {
        q: "What is Create (create.xyz)?",
        a: "Create is a prompt-to-app builder: you describe what you want in plain language and it generates a working app or site, with built-in integrations to add real functionality.",
      },
      {
        q: "Is Create good for beginners?",
        a: "Yes — it's one of the more approachable tools, with a friendly workflow aimed at non-developers who want a quick, shareable result.",
      },
      {
        q: "Can Create build complex apps?",
        a: "It's best for simpler apps and prototypes. For complex logic or a product you expect to scale heavily, a more established tool will give you more depth and control.",
      },
    ],
  },

  cursor: {
    slug: "cursor",
    updated: "2026-06-24",
    tldr: "Cursor is the AI code editor most professional developers have settled on: a polished VS Code fork with tab completion, an in-editor chat and an agent that makes confident multi-file changes with real codebase awareness. If you write code, it's the most productive AI tool here; if you don't, it isn't for you.",
    pricingTiers: [
      {
        name: "Hobby (Free)",
        price: "$0",
        unlocks:
          "A limited number of completions and agent requests — enough to feel the workflow.",
      },
      {
        name: "Pro",
        price: "~$20/mo",
        unlocks:
          "The plan most developers use: greatly expanded completions and agent usage.",
      },
      {
        name: "Ultra",
        price: "~$200/mo",
        unlocks:
          "Much higher limits for developers who lean on the agent all day.",
      },
      {
        name: "Teams",
        price: "~$40/user/mo",
        unlocks: "Org controls, privacy mode and centralised billing.",
      },
    ],
    bestFor: [
      "Professional developers working in real, large codebases",
      "Multi-file refactors and feature work with agent help",
      "Anyone who wants AI speed without giving up control of the code",
      "Teams standardising on one AI-native editor",
    ],
    notIdealFor: [
      "Non-developers who want a no-code app from a prompt",
      "People who never write code",
      "Very light users who won't approach the AI limits",
    ],
    faqs: [
      {
        q: "Is Cursor free?",
        a: "There's a free Hobby tier with limited completions and agent requests. Most developers move to Pro (around $20/mo) for serious daily use. Check Cursor's pricing for current limits.",
      },
      {
        q: "Is Cursor better than GitHub Copilot?",
        a: "For agentic, multi-file work most developers find Cursor ahead, because the whole editor is built around AI rather than adding it as a plugin. Copilot is excellent for inline completion inside an unchanged VS Code.",
      },
      {
        q: "What is Cursor's agent?",
        a: "The agent can plan and apply changes across multiple files in your project, run commands, and iterate — going well beyond single-line autocomplete while keeping you in the review loop.",
      },
      {
        q: "Does Cursor work on my existing codebase?",
        a: "Yes — that's its core strength. It indexes your repository for context, so its suggestions and edits fit your actual code rather than generic snippets.",
      },
      {
        q: "Do I have to leave VS Code?",
        a: "Cursor is a fork of VS Code, so it feels immediately familiar and keeps your extensions and keybindings. You switch editors, but not your whole workflow.",
      },
    ],
  },

  windsurf: {
    slug: "windsurf",
    updated: "2026-06-21",
    tldr: "Windsurf (formerly Codeium) is a polished agentic IDE built around 'flow' — its Cascade agent keeps deep, whole-codebase context for smooth multi-step edits. It's the strongest direct alternative to Cursor, and often wins on feel, free-tier generosity and pricing.",
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        unlocks:
          "A genuinely generous free tier with autocomplete and limited agent use.",
      },
      {
        name: "Pro",
        price: "~$15/mo",
        unlocks: "Expanded agent (Cascade) usage and higher limits for solo devs.",
      },
      {
        name: "Teams",
        price: "~$30/user/mo",
        unlocks: "Collaboration, admin controls and centralised billing.",
      },
      {
        name: "Enterprise",
        price: "Custom",
        unlocks: "Self-hosting options, security and support for larger orgs.",
      },
    ],
    bestFor: [
      "Developers wanting a Cursor-class agent with strong codebase context",
      "Individuals who value a generous free tier",
      "People who prefer Windsurf's cleaner, flow-focused feel",
      "Teams comparing AI IDEs on price and experience",
    ],
    notIdealFor: [
      "Non-developers and no-code builders",
      "Anyone who needs absolute long-term certainty on product direction",
      "People who never write code",
    ],
    faqs: [
      {
        q: "Is Windsurf the same as Codeium?",
        a: "Yes — Windsurf is the evolution of Codeium's product, now centred on the Windsurf agentic IDE rather than just an autocomplete plugin.",
      },
      {
        q: "Windsurf vs Cursor — which is better?",
        a: "They're close. Cursor has the larger mindshare; Windsurf often wins on free-tier generosity, pricing and the feel of its Cascade agent. Try both — most developers pick on feel.",
      },
      {
        q: "What is Cascade?",
        a: "Cascade is Windsurf's agent: it keeps deep context across your codebase to plan and apply coherent, multi-step changes while you stay in control.",
      },
      {
        q: "Is Windsurf free?",
        a: "Yes, there's a notably generous free tier. Paid plans (from around $15/mo) raise the agent limits for heavier use. Confirm current limits on Windsurf's site.",
      },
    ],
  },

  kiro: {
    slug: "kiro",
    updated: "2026-06-19",
    tldr: "Kiro is AWS's agentic IDE with a distinctive spec-driven workflow: it turns your requirements into specs, plans and tasks before writing code, and uses agent hooks to automate routine work. It's aimed at developers who want structure and production-readiness, not just fast demos.",
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        unlocks: "A limited number of agent interactions to try the workflow.",
      },
      {
        name: "Pro",
        price: "~$19/mo",
        unlocks: "A solid monthly allowance of agent interactions for regular use.",
      },
      {
        name: "Pro+",
        price: "~$39/mo",
        unlocks: "A larger allowance for heavier, ongoing agent-driven work.",
      },
      {
        name: "Enterprise",
        price: "Custom",
        unlocks: "Org controls, security and support, with AWS behind it.",
      },
    ],
    bestFor: [
      "Developers who want structure — specs, plans and tasks — around AI work",
      "Teams taking AI-built features toward production",
      "People who like automating routine steps with agent hooks",
      "Anyone already invested in the AWS ecosystem",
    ],
    notIdealFor: [
      "Non-developers wanting a no-code builder",
      "Quick, throwaway tasks where the spec process feels heavy",
      "Those who want the largest, most mature ecosystem today",
    ],
    faqs: [
      {
        q: "What is spec-driven development in Kiro?",
        a: "Instead of jumping straight to code, Kiro first turns your request into a written spec, then a plan, then discrete tasks — so the AI builds against agreed requirements and the result is easier to maintain.",
      },
      {
        q: "Who makes Kiro?",
        a: "Kiro is built by AWS, which gives it real resources and a focus on taking AI-assisted work from prototype to production.",
      },
      {
        q: "Is Kiro free?",
        a: "There's a free tier with limited agent interactions; paid plans (from around $19/mo) raise the limits. Check Kiro's pricing for current details.",
      },
      {
        q: "Kiro vs Cursor — how do they differ?",
        a: "Cursor optimises for fast, flexible in-editor AI; Kiro adds an opinionated spec-and-tasks structure on top. Choose Kiro if you want process and production-readiness, Cursor if you want speed and flexibility.",
      },
    ],
  },
};

export const reviewBodies: Record<
  string,
  () => Promise<{ default: ComponentType }>
> = {
  lovable: () => import("./lovable.mdx"),
  bolt: () => import("./bolt.mdx"),
  v0: () => import("./v0.mdx"),
  base44: () => import("./base44.mdx"),
  replit: () => import("./replit.mdx"),
  framer: () => import("./framer.mdx"),
  webflow: () => import("./webflow.mdx"),
  bubble: () => import("./bubble.mdx"),
  create: () => import("./create.mdx"),
  cursor: () => import("./cursor.mdx"),
  windsurf: () => import("./windsurf.mdx"),
  kiro: () => import("./kiro.mdx"),
};

export function getReviewMeta(slug: string): ReviewMeta | undefined {
  return reviewsMeta[slug];
}

export const reviewSlugs = Object.keys(reviewsMeta);
