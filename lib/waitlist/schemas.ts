import { z } from "zod";

import {
  EARNINGS_OPTIONS,
  NICHE_OPTIONS,
  PAIN_OPTIONS,
  REFERRAL_OPTIONS,
  WAITLIST_SOURCES,
} from "./options";

export const waitlistSignupSchema = z.object({
  email: z.string().email(),
  source: z.enum(WAITLIST_SOURCES),
  website: z.string().max(0).optional(),
  utmSource: z.string().max(120).optional(),
  utmMedium: z.string().max(120).optional(),
  utmCampaign: z.string().max(120).optional(),
});

export const waitlistProfileSchema = z.object({
  profileToken: z.string().uuid(),
  name: z.string().max(120).optional(),
  niche: z.enum(NICHE_OPTIONS).optional(),
  earningsBand: z.enum(EARNINGS_OPTIONS).optional(),
  painPoint: z.enum(PAIN_OPTIONS).optional(),
  referralSource: z.enum(REFERRAL_OPTIONS).optional(),
  upworkUrl: z.string().url().max(500).optional().or(z.literal("")),
  skipped: z.boolean().optional(),
});

export type WaitlistSignupInput = z.infer<typeof waitlistSignupSchema>;
export type WaitlistProfileInput = z.infer<typeof waitlistProfileSchema>;
