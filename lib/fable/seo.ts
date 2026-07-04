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
  title: "UPXL — Upwork Chrome Extension | ToS-Safe OS for Freelancers",
  description:
    "UPXL is the Upwork OS built for ToS compliance. Vet clients, draft AI proposals in your voice, track every deal — you click Submit on every bid. No auto-bidding or auto-apply. Join the waitlist.",
  path: "/",
});

export const FAQ_ITEMS = [
  {
    question: "Will UPXL get my Upwork account banned?",
    answer:
      "UPXL is designed for Upwork's compliant workflow: prepare and support your work, but you decide and send. It does not auto-submit proposals, auto-bid, or perform actions faster than a human. You review every client score, edit every draft, and click Submit yourself — the pattern Upwork's automation policy allows.",
  },
  {
    question: "Is auto-bidding or auto-apply allowed on Upwork?",
    answer:
      "No. Upwork's help center states that unapproved bots and browser tools that automate interactions — including proposal submission at machine speed — can trigger warnings, restrictions, or permanent account blocks. AI bidding and hands-off auto-apply violate that policy regardless of which vendor sells the tool.",
  },
  {
    question: "What is UPXL?",
    answer:
      "UPXL is the Upwork operating system — a Chrome extension that vets clients, drafts AI proposals in your voice, and tracks deals in a CRM. Unlike auto-apply tools, UPXL never sends bids for you. You stay in control on every connect you spend.",
  },
  {
    question: "How is UPXL different from U Never Sleep or auto-apply tools?",
    answer:
      "U Never Sleep and similar services optimize for high-volume automated proposal sending. That hands-off model conflicts with Upwork's requirement that humans decide and send. UPXL automates preparation — job scoring, drafting, pipeline tracking — not submission.",
  },
  {
    question: "How is UPXL different from GigRadar?",
    answer:
      "GigRadar targets agency-scale cloud automation and Business Manager workflows at high volume. UPXL is an Upwork OS for individual freelancers who want intelligence inside their own session — with vetting, voice-matched drafts, and manual submission on every bid.",
  },
  {
    question: "Is UPXL a GigRadar alternative?",
    answer:
      "Yes, for solo freelancers who want a ToS-aligned GigRadar alternative without agency overhead. UPXL focuses on client vetting, proposal quality, and pipeline visibility — with you clicking Submit on every proposal.",
  },
  {
    question: "Is UPXL a U Never Sleep alternative?",
    answer:
      "Yes. If you want Upwork tooling without auto-submit risk, UPXL is a U Never Sleep alternative built on human-in-the-loop control: vet clients, approve drafts, submit manually, track outcomes.",
  },
  {
    question: "Is UPXL an Upwork Chrome extension?",
    answer:
      "Yes. UPXL runs as a Chrome extension alongside your normal Upwork workflow — surfacing job signals, client scores, proposal drafts, and pipeline context. It augments how you work; it does not replace your judgment or your Submit click.",
  },
  {
    question: "What can UPXL do that spreadsheets and ChatGPT cannot?",
    answer:
      "UPXL connects job discovery, client vetting, proposal generation, CRM, and analytics in one ToS-aligned loop. Spreadsheets and generic ChatGPT tabs do not flag bad clients before you spend connects, track ROI per niche, or surface reply context when a client answers weeks later.",
  },
] as const;

export const ALTERNATIVE_ROWS = [
  {
    name: "UPXL",
    highlight: true,
    type: "Upwork OS",
    submission: "You review & click Submit",
    automation: "Prepare only — vet, draft, track",
    stance: "Built for Upwork ToS compliance",
  },
  {
    name: "GigRadar",
    highlight: false,
    type: "Cloud agency platform",
    submission: "BM / agency submission models",
    automation: "Agency-scale job monitoring & bidding",
    stance: "Built for high-volume agencies",
  },
  {
    name: "U Never Sleep",
    highlight: false,
    type: "Automation service",
    submission: "Automated proposal sending",
    automation: "Auto-apply / send while you sleep",
    stance: "Conflicts with human-must-send policy",
  },
] as const;

export const SEO_PAGES = [
  {
    slug: "upwork-chrome-extension",
    title: "Upwork Chrome Extension — UPXL",
    navLabel: "Chrome extension",
    shortTitle: "ToS-safe Upwork Chrome extension — no auto-submit",
  },
  {
    slug: "gigradar-alternative",
    title: "GigRadar Alternative — UPXL",
    navLabel: "GigRadar alt.",
    shortTitle: "ToS-safe GigRadar alternative — you click Submit",
  },
  {
    slug: "u-never-sleep-alternative",
    title: "U Never Sleep Alternative — UPXL",
    navLabel: "UNS alt.",
    shortTitle: "U Never Sleep alternative without auto-apply",
  },
] as const;

export const CHROME_EXTENSION_PAGE = {
  h1: "The ToS-safe Upwork Chrome extension",
  intro:
    "UPXL is a Chrome extension and Upwork OS that helps you vet clients, draft proposals in your voice, and track every deal — without auto-bidding or auto-submit. You click Submit on every bid.",
  sections: [
    {
      title: "Why Upwork freelancers avoid auto-apply extensions",
      body:
        "Upwork's official policy prohibits unapproved automation that submits proposals or acts faster than a human. Auto-bidders and hands-off auto-apply tools — regardless of brand — sit on the wrong side of that line and can trigger account restrictions.",
    },
    {
      title: "What UPXL does — and deliberately does not do",
      body:
        "UPXL surfaces matching jobs, scores clients with GO/REVIEW/SKIP, drafts personalized proposals with RAG on your past wins, and tracks your pipeline. It does not auto-submit proposals, auto-bid, or send applications while you sleep. You review, edit, and click Submit.",
    },
    {
      title: "UPXL vs auto-apply and agency automation tools",
      body:
        "Compared to U Never Sleep's automated sending or GigRadar's agency-scale cloud bidding, UPXL is built for the compliant path Upwork describes: tools prepare, humans decide and send. Smarter vetting beats spray-and-pray — especially when each connect costs $2.25.",
    },
  ],
  meta: buildPageMetadata({
    title: "Upwork Chrome Extension — UPXL | ToS-Safe, No Auto-Submit",
    description:
      "UPXL is the ToS-aligned Upwork Chrome extension. Vet clients, draft AI proposals, track deals — you click Submit on every bid. No auto-bidding or auto-apply. Join the waitlist.",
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
  h1: "A ToS-safe GigRadar alternative for Upwork freelancers",
  intro:
    "Looking for a GigRadar alternative without auto-submit risk? UPXL is an Upwork OS for solo freelancers — vet clients, draft proposals in your voice, and click Submit yourself on every bid.",
  sections: [
    {
      title: "When agency automation is not what you need",
      body:
        "GigRadar excels at agency workflows, Business Manager automation, and high-volume lead generation. Solo freelancers often need something different: better client vetting, voice-matched proposals, and a workflow where they — not a bot — send every bid.",
    },
    {
      title: "UPXL vs GigRadar on Upwork policy",
      body:
        "Upwork prohibits unapproved automation that submits proposals or automates interactions. UPXL takes the compliant path: prepare smarter with Smart Job Feed, Client Vetting, and AI drafts — then you review and submit manually. No credential handoff, no blind auto-submission.",
    },
    {
      title: "Who should choose UPXL over GigRadar",
      body:
        "If you searched 'GigRadar alternative' because you want proposal quality and account safety — not another agency ops layer — UPXL is built for you. Join the waitlist; first 500 members get 6 months free.",
    },
  ],
  meta: buildPageMetadata({
    title: "GigRadar Alternative — UPXL | ToS-Safe Upwork OS",
    description:
      "UPXL vs GigRadar: the ToS-aligned alternative for Upwork freelancers. Client vetting, AI proposals you approve, manual submission — no auto-bidding. Join the waitlist.",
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
  h1: "A U Never Sleep alternative without auto-submit risk",
  intro:
    "U Never Sleep automates proposal sending at scale. UPXL is the alternative for freelancers who want Upwork's compliant workflow: prepare with AI, decide yourself, submit manually.",
  sections: [
    {
      title: "Why auto-apply tools worry experienced freelancers",
      body:
        "Upwork's help center warns that unapproved automation — including tools that submit proposals or act faster than humans — can trigger warnings, restrictions, or permanent blocks. Auto-apply and 'proposals while you sleep' models conflict with the policy that humans must decide and send.",
    },
    {
      title: "What UPXL does instead of auto-apply",
      body:
        "UPXL monitors job fit, scores clients with GO/REVIEW/SKIP, drafts personalized proposals in your voice, and tracks your pipeline. You edit every draft and click Submit. No automated sending, no spray-and-pray volume plays.",
    },
    {
      title: "Better connects ROI beats more connects spent",
      body:
        "At $2.25 per connect, blind volume hurts. UPXL helps you skip bad clients, write stronger proposals, and learn which niches convert — without handing submission control to an auto-bidder.",
    },
  ],
  meta: buildPageMetadata({
    title: "U Never Sleep Alternative — UPXL | No Auto-Submit",
    description:
      "UPXL is a ToS-safe U Never Sleep alternative. Vet clients, draft AI proposals, submit manually — no auto-apply or auto-bidding. Join the waitlist — first 500 get 6 months free.",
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
