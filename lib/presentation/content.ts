export const PRESENTATION_NAV = [
  { href: "#hero", label: "Home" },
  { href: "#problem", label: "Problem" },
  { href: "#features", label: "Features" },
  { href: "#extension", label: "Extension" },
  { href: "#stack", label: "Stack" },
  { href: "#pricing", label: "Pricing" },
  { href: "#roadmap", label: "Roadmap" },
] as const;

export const HERO_STATS = [
  { value: "9", accent: "+", label: "Feature Modules" },
  { value: "6", accent: "×", label: "Chrome Extension Pages" },
  { value: "$", accent: "49", label: "vs $470/mo competitor", prefix: true },
  { value: "0", accent: "%", label: "ToS risk (human-assisted)" },
] as const;

export type CompetitorRow = {
  name: string;
  price: string;
  cells: ("tick" | "cross" | "partial")[];
  partialLabel?: string;
  isUpxl?: boolean;
};

export const COMPETITOR_COLUMNS = [
  "Profile AI",
  "Proposals",
  "Job Vetting",
  "Full CRM",
  "Chat Assist",
  "Analytics",
  "Solo Plan",
  "ToS Safe",
] as const;

export const COMPETITORS: CompetitorRow[] = [
  {
    name: "GigRadar",
    price: "$470/mo",
    cells: ["tick", "tick", "partial", "cross", "cross", "tick", "cross", "cross"],
    partialLabel: "partial",
  },
  {
    name: "Pouncer.ai",
    price: "$49/mo",
    cells: ["tick", "tick", "cross", "cross", "cross", "cross", "tick", "tick"],
  },
  {
    name: "Convertix",
    price: "unlisted",
    cells: ["tick", "tick", "cross", "cross", "cross", "partial", "cross", "tick"],
    partialLabel: "partial",
  },
  {
    name: "UpHunt",
    price: "free",
    cells: ["partial", "cross", "cross", "cross", "cross", "cross", "tick", "tick"],
    partialLabel: "score only",
  },
  {
    name: "BidPilot",
    price: "$29/mo",
    cells: ["cross", "tick", "cross", "cross", "cross", "cross", "tick", "tick"],
  },
  {
    name: "UPXL ✦",
    price: "$49/mo",
    cells: ["tick", "tick", "tick", "tick", "tick", "tick", "tick", "tick"],
    isUpxl: true,
  },
];

export type ModuleBadge = "new" | "kill" | "core" | "moat";

export type ProductModule = {
  id: string;
  icon: string;
  iconBg: string;
  title: string;
  badge: ModuleBadge;
  features: string[];
};

export const PRODUCT_MODULES: ProductModule[] = [
  {
    id: "chat-assist",
    icon: "💬",
    iconBg: "rgba(0,229,160,0.1)",
    title: "Chat Assist",
    badge: "new",
    features: [
      "Sidebar activates automatically on upwork.com/messages/*",
      "Context panel: your bid, proposal text, job desc, client score — all in one view",
      "Message intent classifier: negotiation / timeline / technical / scope change",
      "AI reply drafts based on full proposal context (not generic)",
      "Rate floor logic: never suggests going below your configured minimum",
      "Negotiation playbook: anchor high → first concession small",
      "Interview prep: job description → likely client questions + your best answers",
      'One-click "Mark as Interview" — advances CRM stage from chat',
      "Auto-logs conversation to CRM deal timeline",
    ],
  },
  {
    id: "proposals-sync",
    icon: "📋",
    iconBg: "rgba(61,158,255,0.1)",
    title: "Proposals Sync",
    badge: "new",
    features: [
      "Scrapes /ab/proposals — all your submitted bids, including phone applies",
      "Pulls: job title, your bid amount, submitted date, current status",
      "Background alarm sync every 4 hours via service worker",
      "Merges into CRM with zero duplicates (keyed on job URL)",
      'Flags "viewed by client but no reply" → triggers follow-up suggestion',
      "Visits each proposal detail page to retrieve your written text",
      "Detects status changes: Active → Interviewing → Archived → Hired",
      "Fills the mobile apply gap — CRM is always complete",
    ],
  },
  {
    id: "profile-engine",
    icon: "🧬",
    iconBg: "rgba(255,68,85,0.1)",
    title: "Profile Engine",
    badge: "kill",
    features: [
      "AI profile score 0–100 with per-section breakdown and actionable fixes",
      "Dynamic title generator: niche × skill × outcome formula",
      "Overview rewriter trained on $100K+ earner profile patterns",
      "Keyword gap analysis vs top 10 freelancers in your niche",
      "Skill tag recommender: trending up vs declining skills",
      "Portfolio audit: which items to show for which job types",
      "A/B test two profile versions — track invite rate change over time",
      "Specialized Profile migration helper (Upwork retired this May 2026)",
    ],
  },
  {
    id: "job-intelligence",
    icon: "🔍",
    iconBg: "rgba(255,184,0,0.1)",
    title: "Job Intelligence",
    badge: "kill",
    features: [
      "Client vetting score (payment verified, hire rate, total spent, past reviews)",
      "GO / REVIEW / SKIP decision with plain-language reasoning",
      "Red flag detector: scope creep language, lowball budget signals, flaky patterns",
      "Connects ROI predictor: expected win probability × job value before you apply",
      "Job freshness alert: applying in first 30 min = 3× better reply rate",
      "Score overlay badge on search results page — no need to open each job",
      "Chrome extension clips job data directly into CRM queue",
      "Repeat client detector: flags clients who hired you before",
    ],
  },
  {
    id: "proposal-studio",
    icon: "✍️",
    iconBg: "rgba(155,109,255,0.1)",
    title: "Proposal Studio",
    badge: "kill",
    features: [
      "AI generates full proposal from job description in one click",
      "Learns YOUR writing tone from your past winning proposals",
      "Unique hook generator per job — never a generic opener",
      "Auto-answers client questionnaire fields intelligently",
      "Length optimizer: short job = tight proposal; complex = detailed",
      "Portfolio matcher: auto-picks your 2 best relevant items per job",
      "A/B tracking: which proposal styles are winning for you",
      "Spam / generic score check before you submit",
      "Multi-language support for international clients",
    ],
  },
  {
    id: "crm-dashboard",
    icon: "📊",
    iconBg: "rgba(61,158,255,0.1)",
    title: "CRM Dashboard",
    badge: "core",
    features: [
      "Kanban pipeline: Submitted → Viewed → Reply → Interview → Offer → Won → Lost",
      "Auto-populated from Chrome extension + Proposals page sync",
      "Client 360 view: all proposals, contracts, and chat history in one place",
      "Smart follow-up automation: nudges at 48h, 5d, and 10d no-response",
      "Contract timeline with milestone alerts and deadline tracking",
      "Client health score: risk of churn vs upsell opportunity",
      "Bulk CSV import — supports your existing Excel CRM data",
      "Mobile PWA for deal tracking on the go",
    ],
  },
  {
    id: "revenue-analytics",
    icon: "💰",
    iconBg: "rgba(0,229,160,0.1)",
    title: "Revenue Analytics",
    badge: "core",
    features: [
      "Monthly and quarterly revenue vs target with progress tracking",
      "Connects spend ROI: cost-per-connect → cost-per-contract closed",
      "Win rate breakdown by niche, budget tier, and client country",
      "Real net income: Upwork fee tiers + your tax rate applied",
      "Best day and time to bid heatmap (your personal data)",
      "Proposal → Interview → Offer → Close funnel chart",
      "Revenue forecasting from current pipeline weighted value",
      "Benchmark: compare your stats to top earners in your niche",
    ],
  },
  {
    id: "agency-team",
    icon: "👥",
    iconBg: "rgba(255,184,0,0.1)",
    title: "Agency & Team",
    badge: "core",
    features: [
      "Multi-seat workspace with owner / bidder / viewer roles",
      "Manage multiple Upwork profiles under one workspace",
      "Shared proposal library with approval workflow before submit",
      "Bidder performance leaderboard across team members",
      "Client assignment and handoff system with notes",
      "Sub-contractor tracker with payment split calculator",
      "White-label reporting for agency clients",
    ],
  },
  {
    id: "ai-coach",
    icon: "📚",
    iconBg: "rgba(155,109,255,0.1)",
    title: "AI Coach",
    badge: "moat",
    features: [
      '"Why am I not getting replies?" — AI diagnosis from your CRM data',
      "Upwork algorithm news feed: scraped Upwork community posts",
      "Proposal review: submit a draft → get a score + specific improvements",
      "Niche playbooks: SaaS, mobile, AI, design — what clients actually want",
      "Weekly digest email: your performance metrics + market intelligence",
      "Benchmark against top earners in your exact niche",
      "Personal knowledge base: your wins, your style, your positioning",
    ],
  },
];

export const CHAT_FLOW = [
  { label: "Trigger", value: "Client msgs you" },
  { label: "Extension detects", value: "Chat URL match" },
  { label: "CRM Lookup", value: "Find matching deal", highlight: true },
  { label: "Context panel", value: "Bid + proposal text", highlight: true },
  { label: "AI drafts reply", value: "Based on context", highlight: true },
  { label: "You approve", value: "One-click send" },
  { label: "CRM logs", value: "Auto timeline" },
] as const;

export const EXTENSION_PAGES = [
  {
    status: "built" as const,
    page: "Job Listing",
    url: "upwork.com/jobs/*",
    desc: "Scrapes job details, calculates vetting score, clips the job to your CRM queue.",
  },
  {
    status: "new" as const,
    page: "Submitted Proposals",
    url: "upwork.com/ab/proposals/*",
    desc: "Syncs all submitted bids including phone applies. Background alarm runs every 4 hours.",
  },
  {
    status: "new" as const,
    page: "Chat / Messages",
    url: "upwork.com/messages/*",
    desc: "Chat Assist sidebar. Surfaces your bid + proposal, classifies intent, drafts AI reply.",
  },
  {
    status: "new" as const,
    page: "Contract Room",
    url: "upwork.com/ab/contracts/*",
    desc: 'Detects contract award — auto-advances CRM to "Won" and logs the contract value.',
  },
  {
    status: "new" as const,
    page: "Search Results",
    url: "upwork.com/nx/find-work/*",
    desc: "Overlays GO / REVIEW / SKIP score badges on job cards. Decide without opening each job.",
  },
  {
    status: "new" as const,
    page: "Profile Page",
    url: "upwork.com/freelancers/*",
    desc: "Runs live profile score audit when you view your own profile. Shows improvement tips inline.",
  },
];

export const TECH_STACK = [
  [
    { layer: "Frontend", name: "Next.js 15", sub: "App Router · RSC · Tailwind CSS" },
    { layer: "Backend / API", name: "NestJS", sub: "REST + WebSockets + BullMQ queues" },
    { layer: "Database", name: "Supabase", sub: "Postgres · Auth · Realtime" },
    { layer: "AI Layer", name: "Claude API", sub: "Proposals · Profile · Chat Assist" },
  ],
  [
    { layer: "Chrome Extension", name: "MV3 ✓", sub: "Clipper built · 5 new pages to add" },
    { layer: "Scraping", name: "Apify", sub: "Algorithm feed · Community posts" },
    { layer: "Payments", name: "Stripe", sub: "Subscriptions + usage billing" },
    { layer: "Notifications", name: "Resend + Novu", sub: "Transactional email + in-app" },
  ],
] as const;

export const PRICING_TIERS = [
  {
    tier: "Free",
    price: "0",
    vs: "Acquisition hook",
    featured: false,
    features: [
      "Profile score (read-only)",
      "5 AI proposals / month",
      "Basic CRM (10 deals)",
      "Chrome extension",
      "Export locked",
    ],
  },
  {
    tier: "Solo Pro",
    price: "49",
    vs: "vs $470/mo GigRadar",
    featured: true,
    features: [
      "Unlimited proposals",
      "Full CRM + Chat Assist",
      "Revenue analytics",
      "Job vetting scores",
      "Proposals page sync",
      "AI Coach",
    ],
  },
  {
    tier: "Agency",
    price: "129",
    vs: "5 seats included",
    featured: false,
    features: [
      "Everything in Solo Pro",
      "Multi-profile management",
      "Team CRM + approvals",
      "Performance leaderboard",
      "White-label reports",
    ],
  },
  {
    tier: "Scale",
    price: "249",
    vs: "Unlimited seats",
    featured: false,
    features: [
      "Everything in Agency",
      "AI Bidder Agent (human-assisted)",
      "Algorithm change monitor",
      "API access",
      "Custom onboarding",
      "Priority support",
    ],
  },
] as const;

export const ROADMAP_PHASES = [
  {
    phase: "Phase 1 · Weeks 1–4",
    title: "MVP Core",
    className: "p1",
    items: [
      "Profile Engine",
      "Proposal Studio",
      "CRM Kanban Board",
      "Chrome Ext (job clip + chat)",
      "Supabase auth + Stripe billing",
    ],
  },
  {
    phase: "Phase 2 · Weeks 5–8",
    title: "Intelligence",
    className: "p2",
    items: [
      "Job vetting scores",
      "Proposals page sync",
      "Revenue analytics",
      "Follow-up automation",
      "AI Coach v1",
    ],
  },
  {
    phase: "Phase 3 · Weeks 9–12",
    title: "Team Scale",
    className: "p3",
    items: [
      "Agency / team mode",
      "Multi-profile management",
      "Proposal A/B testing",
      "Benchmark data",
      "Mobile PWA",
    ],
  },
  {
    phase: "Phase 4 · Week 13+",
    title: "Moat",
    className: "p4",
    items: [
      "AI Bidder Agent",
      "Algorithm monitor",
      "White-label reports",
      "API access",
      "Custom onboarding",
    ],
  },
] as const;
