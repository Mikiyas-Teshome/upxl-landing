import type { Metadata } from "next";

import { SITE } from "./content";

export const SEO_KEYWORDS = [
  "UPXL",
  "Upwork",
  "Upwork Chrome extension",
  "Upwork chrome extension",
  "chrom extension",
  "Upwork freelancer tools",
  "Upwork proposal writer",
  "Upwork AI proposals",
  "Upwork CRM",
  "Upwork client vetting",
  "Upwork automation",
  "GigRadar alternative",
  "GigRadar",
  "U Never Sleep alternative",
  "U Never Sleep",
  "YouNeverSleep",
  "Upwork operating system",
  "freelance proposal software",
] as const;

export const DEFAULT_OG_IMAGE = "/opengraph-image";

type PageMetaInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: readonly string[];
  noIndex?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  path = "",
  keywords = SEO_KEYWORDS,
  noIndex = false,
}: PageMetaInput): Metadata {
  const url = path ? `${SITE.url}${path}` : SITE.url;

  return {
    title,
    description,
    keywords: [...keywords],
    metadataBase: new URL(SITE.url),
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large" },
        },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${SITE.name} — Upwork Chrome extension for freelancers`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    applicationName: SITE.name,
    category: "technology",
  };
}

export const HOME_METADATA = buildPageMetadata({
  title: "UPXL — Upwork Chrome Extension | AI Proposals, Vetting & CRM",
  description:
    "UPXL is the Upwork Chrome extension and operating system for serious freelancers. Vet clients, write AI proposals in your voice, and track every deal — a smarter alternative to GigRadar and U Never Sleep. Join the waitlist.",
  path: "/",
});

export const FAQ_ITEMS = [
  {
    question: "What is UPXL?",
    answer:
      "UPXL is an Upwork Chrome extension and operating system for freelancers. It combines smart job discovery, client vetting, AI proposal writing in your voice, a CRM pipeline, chat assist, and analytics — all running inside Upwork.",
  },
  {
    question: "Is UPXL an Upwork Chrome extension?",
    answer:
      "Yes. UPXL is a Chrome extension built for Upwork. It overlays your normal Upwork workflow with client scoring, proposal drafts, pipeline tracking, and chat context — without replacing the platform you already use.",
  },
  {
    question: "How is UPXL different from GigRadar?",
    answer:
      "GigRadar focuses on agency-scale cloud automation and Business Manager workflows. UPXL is a Chrome extension built for individual freelancers and small teams who want intelligence inside Upwork — client vetting, voice-matched proposals, CRM, and analytics in one loop you control.",
  },
  {
    question: "Is UPXL a GigRadar alternative?",
    answer:
      "Yes. Freelancers searching for a GigRadar alternative often want proposal quality, client vetting, and pipeline visibility without agency overhead. UPXL delivers that as an Upwork Chrome extension with human-in-the-loop control on every bid.",
  },
  {
    question: "How does UPXL compare to U Never Sleep?",
    answer:
      "U Never Sleep automates proposal sending at scale. UPXL takes a different approach: it helps you decide which jobs deserve a connect, drafts proposals in your voice, and tracks outcomes — so you bid smarter, not just faster.",
  },
  {
    question: "Is UPXL a U Never Sleep alternative?",
    answer:
      "Yes. If you want Upwork automation with more control over client quality and proposal voice, UPXL is a strong U Never Sleep alternative — especially for freelancers who want a Chrome extension workflow with vetting before every bid.",
  },
  {
    question: "Is UPXL safe to use on Upwork?",
    answer:
      "UPXL is designed for human-in-the-loop freelancing: you review every client score, edit every proposal, and submit bids yourself. It augments your Upwork workflow rather than auto-submitting blind applications.",
  },
  {
    question: "What can UPXL do that spreadsheets and ChatGPT cannot?",
    answer:
      "UPXL connects job discovery, client vetting, proposal generation, CRM, and analytics in one system that learns from your wins. Spreadsheets and generic ChatGPT tabs do not track connects ROI, flag bad clients, or surface reply context when a client answers weeks later.",
  },
] as const;

export const ALTERNATIVE_ROWS = [
  {
    name: "UPXL",
    highlight: true,
    type: "Upwork Chrome extension",
    focus: "Vet → propose → track inside Upwork",
    bestFor: "Freelancers who want control + intelligence",
  },
  {
    name: "GigRadar",
    highlight: false,
    type: "Cloud agency platform",
    focus: "Agency automation & BM workflows",
    bestFor: "Large agencies at high volume",
  },
  {
    name: "U Never Sleep",
    highlight: false,
    type: "Automation service",
    focus: "High-volume auto proposals",
    bestFor: "Hands-off outreach at scale",
  },
] as const;

export const SEO_PAGES = [
  {
    slug: "upwork-chrome-extension",
    title: "Upwork Chrome Extension — UPXL",
    navLabel: "Chrome extension",
    shortTitle: "The Upwork Chrome extension built for serious freelancers",
  },
  {
    slug: "gigradar-alternative",
    title: "GigRadar Alternative — UPXL",
    navLabel: "GigRadar alt.",
    shortTitle: "A smarter GigRadar alternative for Upwork freelancers",
  },
  {
    slug: "u-never-sleep-alternative",
    title: "U Never Sleep Alternative — UPXL",
    navLabel: "UNS alt.",
    shortTitle: "A U Never Sleep alternative with vetting and voice-matched proposals",
  },
] as const;

export const CHROME_EXTENSION_PAGE = {
  h1: "The Upwork Chrome extension for winning freelancers",
  intro:
    "UPXL is a Chrome extension that runs inside Upwork — surfacing the right jobs, scoring every client, drafting proposals in your voice, and tracking every deal to Won. No more spreadsheets, ChatGPT tabs, or guesswork.",
  sections: [
    {
      title: "Why freelancers install an Upwork Chrome extension",
      body:
        "The average Upwork win rate sits around 8%. Most freelancers burn connects on bad clients, late bids, and generic proposals. A purpose-built Upwork Chrome extension puts intelligence where you already work — on the job feed, proposal form, messages, and your pipeline.",
    },
    {
      title: "What UPXL does inside Chrome",
      body:
        "Install UPXL from the Chrome Web Store (launching soon), open Upwork, and get Smart Job Feed alerts, GO/REVIEW/SKIP client vetting, AI proposals trained on your wins, Kanban CRM, Chat Assist for late replies, and analytics on connects ROI and niche performance.",
    },
    {
      title: "UPXL vs other Upwork Chrome extensions",
      body:
        "Unlike single-feature extensions that only draft proposals or only refresh the feed, UPXL is a full operating system. Compared to GigRadar's agency cloud stack or U Never Sleep's high-volume auto-send model, UPXL keeps you in control with vetting before every connect and voice-matched drafts you approve.",
    },
  ],
  meta: buildPageMetadata({
    title: "Upwork Chrome Extension — UPXL | Vet, Propose & Track Deals",
    description:
      "UPXL is the Upwork Chrome extension for freelancers. Smart job feed, client vetting, AI proposals in your voice, CRM pipeline, and analytics — running inside Upwork. Join the waitlist.",
    path: "/upwork-chrome-extension",
    keywords: [
      "Upwork Chrome extension",
      "Upwork chrome extension",
      "chrom extension",
      "Upwork extension",
      "Chrome extension for Upwork",
      "UPXL",
      "Upwork freelancer tools",
      "Upwork proposal extension",
    ],
  }),
};

export const GIGRADAR_ALTERNATIVE_PAGE = {
  h1: "The GigRadar alternative built for Upwork freelancers",
  intro:
    "Looking for a GigRadar alternative? UPXL is an Upwork Chrome extension focused on proposal quality, client vetting, and pipeline visibility — built for freelancers who want intelligence inside Upwork, not agency-scale cloud automation.",
  sections: [
    {
      title: "When to consider a GigRadar alternative",
      body:
        "GigRadar excels at agency workflows, Business Manager automation, and high-volume lead generation. Solo freelancers and small teams often need something lighter: vet clients before spending connects, write proposals that sound like them, and see which niches actually convert.",
    },
    {
      title: "How UPXL compares to GigRadar",
      body:
        "UPXL runs as a Chrome extension inside your Upwork session. You get Smart Job Feed, Client Vetting Score, AI Proposal Writer with RAG on your past wins, CRM Pipeline, Chat Assist, and Analytics — with human review on every bid. No credential handoff, no blind auto-submission.",
    },
    {
      title: "Who UPXL is for",
      body:
        "If you searched 'GigRadar alternative' because you want better proposals and fewer wasted connects — not another agency ops layer — UPXL is built for you. Join the waitlist for 6 months free as one of the first 500 members.",
    },
  ],
  meta: buildPageMetadata({
    title: "GigRadar Alternative — UPXL | Upwork Chrome Extension",
    description:
      "Compare UPXL vs GigRadar. UPXL is the Upwork Chrome extension alternative with client vetting, voice-matched AI proposals, CRM, and analytics for freelancers. Join the waitlist.",
    path: "/gigradar-alternative",
    keywords: [
      "GigRadar alternative",
      "GigRadar",
      "Upwork Chrome extension",
      "GigRadar vs UPXL",
      "Upwork automation",
      "Upwork proposal tool",
      "UPXL",
    ],
  }),
};

export const U_NEVER_SLEEP_ALTERNATIVE_PAGE = {
  h1: "The U Never Sleep alternative with vetting and your voice",
  intro:
    "Searching for a U Never Sleep alternative? UPXL automates the hard parts of Upwork — job discovery, client scoring, and proposal drafting — while keeping you in the loop on every connect you spend.",
  sections: [
    {
      title: "What U Never Sleep optimizes for",
      body:
        "U Never Sleep (YouNeverSleep) focuses on high-volume Upwork outreach: monitoring feeds, generating proposals, and sending applications quickly — including while you sleep. That works when volume is the bottleneck.",
    },
    {
      title: "What UPXL optimizes for instead",
      body:
        "UPXL is a U Never Sleep alternative for freelancers who care about connect efficiency and reply quality. Vet clients with GO/REVIEW/SKIP scoring, draft proposals in your vocabulary with RAG, attach work samples automatically, and track funnel performance by niche.",
    },
    {
      title: "Chrome extension workflow, human control",
      body:
        "UPXL installs as an Upwork Chrome extension. You approve every bid, edit every draft, and build a CRM history that feeds analytics. Smarter proposals beat spray-and-pray — especially when each connect costs $2.25.",
    },
  ],
  meta: buildPageMetadata({
    title: "U Never Sleep Alternative — UPXL | Upwork Chrome Extension",
    description:
      "UPXL is a U Never Sleep alternative for Upwork freelancers. Chrome extension with client vetting, AI proposals in your voice, CRM, and analytics. Join the waitlist — first 500 get 6 months free.",
    path: "/u-never-sleep-alternative",
    keywords: [
      "U Never Sleep alternative",
      "U Never Sleep",
      "YouNeverSleep",
      "Upwork Chrome extension",
      "Upwork automation",
      "Upwork proposal writer",
      "UPXL",
    ],
  }),
};

export function getSoftwareApplicationJsonLd(path = "/") {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Chrome",
    browserRequirements: "Requires Google Chrome",
    description: SITE.description,
    url: `${SITE.url}${path === "/" ? "" : path}`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Waitlist — first 500 members receive 6 months free at launch",
      availability: "https://schema.org/PreOrder",
    },
    featureList: [
      "Smart Job Feed for Upwork",
      "Client Vetting Score (GO / REVIEW / SKIP)",
      "AI Proposal Writer with RAG",
      "Upwork CRM Pipeline",
      "Chat Assist for client replies",
      "Freelancer analytics dashboard",
    ],
    keywords: SEO_KEYWORDS.join(", "),
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/images/upxl-logo.png`,
    description: SITE.tagline,
    sameAs: [],
  };
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "en-US",
  };
}
