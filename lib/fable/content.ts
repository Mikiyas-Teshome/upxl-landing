export const SITE = {
  name: "UPXL",
  tagline: "The Upwork Operating System",
  title: "UPXL — Upwork Chrome Extension | AI Proposals, Vetting & CRM",
  description:
    "UPXL is the Upwork OS built for ToS compliance — vet clients, draft AI proposals in your voice, and track every deal. You click Submit on every bid. No auto-bidding. No auto-apply. Join the waitlist.",
  url: "https://upxl.pro",
} as const;

export const UPWORK_POLICY_URL =
  "https://support.upwork.com/hc/en-us/articles/43342677368467-Use-bots-and-other-automation-properly";

/** Lead copy for compliance section + AEO/llms corpus — not shown as a hero widget. */
export const COMPLIANCE_LEAD =
  "UPXL is the Upwork OS built on the line Upwork's own policy allows: automation can prepare and support your work, but humans must decide and send. UPXL vets clients, drafts proposals in your voice, and tracks your pipeline — you review every bid and click Submit yourself. No auto-bidding. No auto-submit.";

export const COMPLIANCE_PILLARS = [
  {
    title: "You click Submit — every time",
    body:
      "UPXL never auto-submits proposals, never auto-bids, and never acts on Upwork faster than you would. It surfaces jobs, scores clients, and drafts copy — the send action is always yours.",
  },
  {
    title: "Auto-apply is against Upwork ToS",
    body:
      "Upwork's help center is explicit: unapproved bots and browser tools that automate interactions can trigger warnings, restrictions, or permanent blocks. Hands-off proposal sending and AI bidding automation sit on the wrong side of that policy.",
  },
  {
    title: "Prepare smarter, not spray-and-pray",
    body:
      "Compliant workflow means genuine, personalized proposals you choose to send — not machine-speed submission or identical copy fired at volume. UPXL helps you pick better jobs and write better bids, not flood the feed.",
  },
  {
    title: "Your connects, your decisions",
    body:
      "Every connect costs real money. GO / REVIEW / SKIP vetting means you only spend connects on clients worth pursuing — then edit the AI draft, attach your work sample, and submit when you're ready.",
  },
] as const;

export const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#product", label: "Chrome extension" },
  { href: "#how", label: "How it works" },
  { href: "#compliance", label: "ToS-safe" },
  { href: "#compare", label: "Compare" },
  { href: "#faq", label: "FAQ" },
] as const;

export const WAITLIST = {
  offer: "6 months free for the first 500 waitlist members",
  noteSuffix: "No spam, ever",
  ctaDescription:
    "Join the waitlist — the first 500 members get 6 months free when UPXL launches. Built by freelancers, for freelancers.",
} as const;

export const STATS = [
  { value: "8", suffix: "%", label: "average win rate on Upwork — 11 of 12 proposals lose", count: 8 },
  { value: "12", suffix: ":1", label: "proposals submitted for every contract won", count: 12 },
  { value: "2.25", prefix: "$", label: "burned in connects on every single proposal", count: 225, money: true },
  { value: "35", prefix: "+", suffix: "%", label: "reply lift when a work sample is included — most forget it", count: 35 },
] as const;

export const FEATURES = [
  {
    icon: "search",
    title: "Smart Job Feed",
    description:
      "AI scans the full Upwork feed and surfaces only jobs matching your niche, rate, and client quality bar. Fresh posts flagged within 60 minutes — before the competition pool grows.",
    tag: "+5–10 pts win rate from early bids",
  },
  {
    icon: "shield",
    title: "Client Vetting Score",
    description:
      "Instant GO / REVIEW / SKIP verdict on any client — payment status, hire rate, spend history, and competition — before you burn a single connect.",
    tag: "30–40 bad clients skipped / month",
  },
  {
    icon: "pen",
    title: "AI Proposal Writer",
    description:
      "RAG engine trained on your own winning proposals. Drafts in your vocabulary, your structure, your voice — quality-scored and work-sample included, every time.",
    tag: "45 min → 5 min per proposal",
  },
  {
    icon: "kanban",
    title: "CRM Pipeline",
    description:
      "A Kanban pipeline built for Upwork, not adapted to it. Every bid tracked from Prospecting to Won — with follow-up reminders, so no deal ever slips through your inbox.",
    tag: "Auto-synced, even mobile applies",
  },
  {
    icon: "chat",
    title: "Chat Assist",
    description:
      "Client finally replies two weeks later? Your original bid, proposal, and job context surface instantly — with AI reply drafts matched to their intent.",
    tag: "15 min scramble → 60 seconds",
  },
  {
    icon: "chart",
    title: "Analytics Dashboard",
    description:
      "Win rate by niche, earnings per connect, JSS trajectory, funnel bottlenecks. Six months of activity turned into one answer: where to focus next.",
    tag: "Know your winning niche in 90 days",
  },
] as const;

export { SHOWCASE_FEATURES } from "./showcase.generated";

export const FLOW_STEPS = [
  { step: "01", title: "Surface", description: "Smart Feed finds high-signal jobs in your niche the hour they post." },
  { step: "02", title: "Vet", description: "Client scored in 3 seconds. GO means bid. SKIP means keep your connects." },
  { step: "03", title: "Propose", description: "AI drafts in your voice, quality-checked, work sample attached — you click Submit." },
  { step: "04", title: "Track", description: "Every deal auto-clipped to your pipeline. Chat Assist converts replies to interviews." },
  { step: "05", title: "Learn", description: "Analytics feed wins back into the system. UPXL learns what wins for you." },
] as const;

export const BEFORE_METRICS = [
  { label: "Win rate", value: "8%" },
  { label: "Earnings per $1 of connects", value: "~$20" },
  { label: "Bad clients filtered out", value: "0" },
  { label: "Proposals with a work sample", value: "~40%" },
  { label: "Time on ops every month", value: "8–12 hrs" },
  { label: "6-month earnings trend", value: "Flat" },
] as const;

export const AFTER_METRICS = [
  { label: "Win rate", value: "14–18%" },
  { label: "Earnings per $1 of connects", value: "$60–$80" },
  { label: "Bad clients filtered out", value: "25–40 / mo" },
  { label: "Proposals with a work sample", value: "100%" },
  { label: "Time on ops every month", value: "Reclaimed" },
  { label: "6-month earnings trend", value: "+30–60%" },
] as const;
