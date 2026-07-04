import type { Tool } from "@/content/tools";
import type { ReviewMeta } from "@/content/reviews/_registry";
import { siteConfig, absoluteUrl } from "./site";

const ORG = {
  "@type": "Organization",
  name: siteConfig.publisher,
  url: siteConfig.url,
} as const;

const AUTHOR = {
  "@type": "Person",
  name: siteConfig.author,
  url: absoluteUrl("/about"),
} as const;

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: ORG,
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.publisher,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Editorial Review schema (our own rating — no fabricated aggregate user ratings). */
export function reviewJsonLd(tool: Tool, meta: ReviewMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    name: `${tool.name} review`,
    url: absoluteUrl(`/reviews/${tool.slug}`),
    datePublished: meta.updated,
    dateModified: meta.updated,
    author: AUTHOR,
    publisher: ORG,
    reviewRating: {
      "@type": "Rating",
      ratingValue: tool.rating,
      bestRating: 5,
      worstRating: 1,
    },
    itemReviewed: {
      "@type": "SoftwareApplication",
      name: tool.name,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      url: tool.url,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "Free tier available; paid plans for full use.",
      },
    },
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function itemListJsonLd(
  items: { name: string; path: string }[],
  listName: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}
