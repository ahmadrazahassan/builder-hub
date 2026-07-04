import type { ComponentType } from "react";

export type GuideMeta = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  /** Tool the guide is built around. */
  toolSlug: string;
  /** Short card/hero summary. */
  summary: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  estTime: string;
};

export const guidesMeta: Record<string, GuideMeta> = {
  "build-a-landing-page-with-lovable": {
    slug: "build-a-landing-page-with-lovable",
    title: "Build a landing page with Lovable",
    description:
      "A step-by-step guide to building and shipping a real landing page with Lovable — from first prompt to a live URL on your own domain.",
    updated: "2026-06-20",
    toolSlug: "lovable",
    summary:
      "Go from a blank prompt to a deployed, custom-domain landing page in an afternoon — no front-end code required.",
    level: "Beginner",
    estTime: "~30–45 min",
  },
  "build-a-saas-mvp-with-lovable": {
    slug: "build-a-saas-mvp-with-lovable",
    title: "Build a SaaS MVP with Lovable",
    description:
      "Build the core of a SaaS MVP with Lovable — auth, a database-backed dashboard and deploy — then take the code to GitHub to keep going.",
    updated: "2026-06-20",
    toolSlug: "lovable",
    summary:
      "Stand up the skeleton of a real SaaS product — accounts, data and a dashboard — and learn where to hand off to code.",
    level: "Intermediate",
    estTime: "~2–3 hours",
  },
  "build-a-portfolio-with-framer": {
    slug: "build-a-portfolio-with-framer",
    title: "Build a portfolio site with Framer",
    description:
      "Design and publish a polished, animated portfolio site with Framer — from AI-generated layout to a custom domain, no code required.",
    updated: "2026-06-23",
    toolSlug: "framer",
    summary:
      "Go from a prompt to a designer-grade, animated portfolio on your own domain — without touching code.",
    level: "Beginner",
    estTime: "~45–60 min",
  },
  "generate-a-ui-with-v0": {
    slug: "generate-a-ui-with-v0",
    title: "Generate a production UI with v0",
    description:
      "Use v0 to generate clean React, Tailwind and shadcn/ui components, then paste them straight into a real Next.js project.",
    updated: "2026-06-23",
    toolSlug: "v0",
    summary:
      "Turn a prompt or screenshot into idiomatic React + shadcn components you can drop into a real codebase.",
    level: "Intermediate",
    estTime: "~30–45 min",
  },
  "ship-a-feature-with-cursor": {
    slug: "ship-a-feature-with-cursor",
    title: "Ship a feature in an existing codebase with Cursor",
    description:
      "Use Cursor's agent to add a real feature to an existing project — planning, multi-file edits, review and testing — the right way.",
    updated: "2026-06-23",
    toolSlug: "cursor",
    summary:
      "Add a real feature to an existing codebase with Cursor's agent — and learn to drive it like a senior engineer, not a vending machine.",
    level: "Advanced",
    estTime: "~1–2 hours",
  },
  "build-and-deploy-an-app-with-bolt": {
    slug: "build-and-deploy-an-app-with-bolt",
    title: "Build and deploy an app with Bolt.new",
    description:
      "Build a working app on your framework of choice in Bolt's in-browser environment, keep tokens under control, and deploy it to Netlify.",
    updated: "2026-06-23",
    toolSlug: "bolt",
    summary:
      "Build a runnable app on any stack in Bolt's in-browser environment and ship it to Netlify — while keeping the token meter in check.",
    level: "Intermediate",
    estTime: "~45–90 min",
  },
};

export const guideBodies: Record<
  string,
  () => Promise<{ default: ComponentType }>
> = {
  "build-a-landing-page-with-lovable": () =>
    import("./build-a-landing-page-with-lovable.mdx"),
  "build-a-saas-mvp-with-lovable": () =>
    import("./build-a-saas-mvp-with-lovable.mdx"),
  "build-a-portfolio-with-framer": () =>
    import("./build-a-portfolio-with-framer.mdx"),
  "generate-a-ui-with-v0": () => import("./generate-a-ui-with-v0.mdx"),
  "ship-a-feature-with-cursor": () =>
    import("./ship-a-feature-with-cursor.mdx"),
  "build-and-deploy-an-app-with-bolt": () =>
    import("./build-and-deploy-an-app-with-bolt.mdx"),
};

export function getGuideMeta(slug: string): GuideMeta | undefined {
  return guidesMeta[slug];
}

export const guideSlugs = Object.keys(guidesMeta);
export const allGuides = Object.values(guidesMeta);
