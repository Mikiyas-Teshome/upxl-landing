export const SITE = {
  name: "UPXL",
  tagline: "The Upwork Operating System",
  title: "UPXL — The Upwork Operating System",
  description:
    "Stop guessing. Start winning on Upwork. UPXL vets clients, writes AI proposals, and tracks every deal — automatically.",
  url: "https://upxl.io",
} as const;

export const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#waitlist", label: "Early access" },
] as const;

export const HERO_WORDS = ["winning", "closing", "scaling"] as const;

export const STATS = [
  { value: 8, suffix: "%", label: "Average Upwork Win Rate", prefix: "" },
  { value: 12, suffix: ":1", label: "Proposals Per Contract", prefix: "" },
  { value: 35, prefix: "+", suffix: "%", label: "Reply Lift with Work Sample" },
  { value: 68, suffix: "%", label: "Clients Prefer Niche Experts", prefix: "" },
] as const;

export const FEATURES = [
  {
    icon: "target",
    name: "Smart Job Feed",
    description:
      "AI filters thousands of daily listings to your exact niche. Only see jobs worth your time and connects.",
    badge: "ai" as const,
  },
  {
    icon: "search",
    name: "Client Vetting Score",
    description:
      "Instant GO / REVIEW / SKIP verdict on every client. Payment, hire rate, competition — scored in seconds.",
    badge: "core" as const,
  },
  {
    icon: "pen-line",
    name: "AI Proposal Writer",
    description:
      "RAG-powered proposals in your voice, trained on your winning submissions. Not ChatGPT. Your style.",
    badge: "ai" as const,
  },
  {
    icon: "kanban",
    name: "CRM Pipeline",
    description:
      "Kanban board from Prospecting to WON. Never lose a lead in your inbox again.",
    badge: "core" as const,
  },
  {
    icon: "trending-up",
    name: "Profile Optimizer",
    description:
      "Live profile score with prioritized fixes. Know exactly what's costing you Upwork search rankings.",
    badge: "core" as const,
  },
  {
    icon: "message-square",
    name: "Chat Assist",
    description:
      "When a client messages you, instantly see your original bid and proposal — with AI reply suggestions.",
    badge: "ai" as const,
  },
  {
    icon: "link",
    name: "Connects Manager",
    description:
      "Track every connect spent. Know your cost-per-interview and boost ROI before you click send.",
    badge: "core" as const,
  },
  {
    icon: "bar-chart",
    name: "Analytics Dashboard",
    description:
      "Win rate trends, JSS trajectory, earnings forecast — your Upwork business intelligence in one screen.",
    badge: "core" as const,
  },
  {
    icon: "smartphone",
    name: "Proposals Page Sync",
    description:
      "Applied via phone? UPXL auto-syncs submitted proposals into CRM. Nothing falls through the cracks.",
    badge: "core" as const,
  },
] as const;

/** Short labels for hero module marquee strip */
export const HERO_MODULE_STRIP = [
  "Smart Job Feed",
  "Client Vetting",
  "AI Proposals",
  "CRM Pipeline",
  "Profile Optimizer",
  "Chat Assist",
  "Connects Manager",
  "Analytics",
  "Proposals Sync",
  "Chrome Extension",
] as const;

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Install Chrome Extension",
    description:
      "One click. UPXL overlays directly onto Upwork — vetting scores and job signals appear inline as you browse.",
  },
  {
    step: "02",
    title: "Train It On Your Voice",
    description:
      "Upload 3–5 past proposals. The AI learns your writing style, your rates, and your positioning in under 3 minutes.",
  },
  {
    step: "03",
    title: "Bid Smart, Close More",
    description:
      "Every job shows a vetting score. Every proposal goes into CRM. Every client message surfaces your context.",
  },
] as const;

export const WAITLIST = {
  count: 127,
  betaOffer: "First 500 signups get 6 months free when we launch.",
} as const;
