export const WAITLIST_SOURCES = ["hero", "cta", "nav"] as const;
export type WaitlistSource = (typeof WAITLIST_SOURCES)[number];

export const NICHE_OPTIONS = [
  "Web Development",
  "Mobile Development",
  "Design & Creative",
  "Writing & Content",
  "Marketing",
  "Data & Analytics",
  "DevOps & Cloud",
  "AI & Machine Learning",
  "Virtual Assistance",
  "Other",
] as const;

export const EARNINGS_OPTIONS = [
  "Under $1k / month",
  "$1k – $3k / month",
  "$3k – $6k / month",
  "$6k – $10k / month",
  "$10k+ / month",
] as const;

export const PAIN_OPTIONS = [
  "Low win rate on proposals",
  "Wasting connects on bad clients",
  "No system to track deals",
  "Slow proposal writing",
  "Inconsistent earnings",
  "Other",
] as const;

export const REFERRAL_OPTIONS = [
  "Upwork community",
  "Twitter / X",
  "LinkedIn",
  "Friend or colleague",
  "YouTube / Podcast",
  "Google search",
  "Other",
] as const;
