export const HERO_BADGES = [
  { dot: "go" as const, label: "GO Score: 92/100", delay: 0, duration: 4.2 },
  { dot: "review" as const, label: "Win Rate: +18%", delay: 0.4, duration: 3.8 },
  { dot: "info" as const, label: "Connects saved: 47", delay: 0.8, duration: 4.6 },
] as const;

export const PAIN_POINTS = [
  "Wasting $2.25+ per proposal on clients who never hire anyone",
  "No way to know if a client is worth bidding on before you apply",
  "Writing proposals from scratch every time, hoping something lands",
  "Losing track of active deals, interviews, and follow-ups in your inbox",
  "Forgetting what you proposed when a client finally messages you back",
] as const;

export const AFTER_METRICS = [
  { label: "Win Rate", value: "18%", delta: "+10pts" },
  { label: "Connect ROI", value: "3.2×", delta: "↑ 220%" },
  { label: "Proposal Time", value: "4 min", delta: "was 45 min" },
  { label: "Skipped Bad Clients", value: "34", delta: "$30.60 saved" },
  { label: "Deals Tracked", value: "100%", delta: "zero lost" },
] as const;

export const FEATURE_ICONS: Record<string, string> = {
  "Smart Job Feed": "🎯",
  "Client Vetting Score": "🔍",
  "AI Proposal Writer": "✍️",
  "CRM Pipeline": "📋",
  "Profile Optimizer": "📈",
  "Chat Assist": "💬",
  "Connects Manager": "🔗",
  "Analytics Dashboard": "📊",
  "Proposals Page Sync": "📱",
};

export const TESTIMONIALS = [
  {
    initials: "AK",
    name: "Arjun K.",
    role: "Full Stack · Beta Tester",
    quote:
      "I used to spend 2 hours a day figuring out which jobs to bid on. UPXL cut that to 20 minutes and my win rate jumped from 6% to 14% in the first month.",
  },
  {
    initials: "SM",
    name: "Sara M.",
    role: "UX Designer · Beta Tester",
    quote:
      "The client vetting score alone is worth it. I stopped wasting connects on clients with 20% hire rates. My ROI per connect went up 3× in 6 weeks.",
  },
  {
    initials: "DT",
    name: "Daniel T.",
    role: "NestJS Dev · Beta Tester",
    quote:
      "When a client messages me days after I applied, I used to scramble to remember what I proposed. Now it's all right there. Game changer.",
  },
  {
    initials: "FO",
    name: "Fatima O.",
    role: "Flutter Dev · Beta Tester",
    quote:
      "The AI proposal writer sounds exactly like me. I showed a friend and they thought I wrote it. I saved 40 minutes on every single application.",
  },
  {
    initials: "BY",
    name: "Bekele Y.",
    role: "Backend Dev · Beta Tester",
    quote:
      "I skipped 34 bad clients in my first month using the GO/SKIP filter. That's over $30 in connects saved and zero wasted cover letters.",
  },
  {
    initials: "RC",
    name: "Raj C.",
    role: "React Dev · Beta Tester",
    quote:
      "The CRM pipeline is what I didn't know I needed. I had deals in 6 different Notion pages. Now everything is in one board and I'm closing more.",
  },
] as const;

export const VETTING_BREAKDOWN = [
  { label: "Payment Verified", points: "+30 pts", width: 100 },
  { label: "Hire Rate 73%", points: "+22 pts", width: 73 },
  { label: "Total Spent $24,500", points: "+20 pts", width: 82 },
  { label: "8 Proposals (Low Competition)", points: "+20 pts", width: 80 },
] as const;

export const VETTING_SCORE = 92;

export const OFFER_CHIPS = [
  "Free during beta",
  "No credit card",
  "Chrome extension included",
  "Cancel anytime",
] as const;
