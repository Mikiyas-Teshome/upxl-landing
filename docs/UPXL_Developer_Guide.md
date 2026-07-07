# UPXL — Full-Stack Technical Developer Guide

> **Version:** 1.0 — June 2026  
> **Platform:** The Upwork Operating System  
> **Stack:** Next.js 15 · React · NestJS · PostgreSQL · Qdrant · Redis · Tailwind CSS · Claude API  
> **Audience:** Full-stack engineers building the UPXL platform

---

## Table of Contents

1. [Product Vision & Scope](#1-product-vision--scope)
2. [Tech Stack & Rationale](#2-tech-stack--rationale)
3. [High-Level System Architecture](#3-high-level-system-architecture)
4. [Upwork Intelligence Layer (Domain Knowledge)](#4-upwork-intelligence-layer-domain-knowledge)
5. [PostgreSQL Database Schema](#5-postgresql-database-schema)
6. [Qdrant Vector DB Collections](#6-qdrant-vector-db-collections)
7. [Redis Architecture](#7-redis-architecture)
8. [RAG Pipeline — Proposal Engine](#8-rag-pipeline--proposal-engine)
9. [AI Integration — Claude API](#9-ai-integration--claude-api)
10. [NestJS Backend — All Modules](#10-nestjs-backend--all-modules)
11. [Next.js Frontend — All Pages & Components](#11-nextjs-frontend--all-pages--components)
12. [Chrome Extension — Full Architecture](#12-chrome-extension--full-architecture)
13. [Authentication & Authorization](#13-authentication--authorization)
14. [Background Jobs & Queues](#14-background-jobs--queues)
15. [API Reference](#15-api-reference)
16. [Environment Variables](#16-environment-variables)
17. [Local Development Setup](#17-local-development-setup)
18. [Deployment Architecture](#18-deployment-architecture)

---

## 1. Product Vision & Scope

UPXL is a full-stack SaaS platform that gives Upwork freelancers and agencies a complete operating system: AI-powered profile optimization, intelligent job vetting, RAG-based proposal generation, a full CRM pipeline, chat assist, and revenue analytics — all connected through a Chrome extension that keeps data synchronized automatically.

### 1.1 Core Problems Solved

| Problem | UPXL Solution |
|---|---|
| Freelancers forget what they bid when clients reply | Chat Assist sidebar surfaces bid + proposal the moment a chat opens |
| Applied on phone → CRM has no record | Proposals page sync scrapes `/ab/proposals` every 4h via service worker |
| Generic AI proposals flood the inbox | RAG engine generates proposals in the user's own voice using their past winners |
| Clients waste connects on bad clients | Pre-apply vetting score (0–100) with GO/REVIEW/SKIP decision |
| No single tool covers profile → proposal → CRM → analytics | UPXL unifies all workflows in one platform |

### 1.2 What This Guide Covers

This guide is the **single source of truth** for engineers. It covers every table, every endpoint, every component, every extension page, and every AI prompt. Nothing should be guessed from this guide — if something is ambiguous, flag it in Slack before coding.

---

## 2. Tech Stack & Rationale

| Layer | Technology | Version | Reason |
|---|---|---|---|
| Frontend Framework | Next.js (App Router) | 15 | RSC, streaming, edge-ready, team familiarity |
| UI Library | React | 19 | Component model, concurrent rendering |
| Styling | Tailwind CSS | 4 | Utility-first, consistent design tokens |
| Backend Framework | NestJS | 11 | Modular, DI, first-class TypeScript, guards/interceptors |
| Primary Database | PostgreSQL | 16 | Relational, ACID, complex joins for CRM + analytics |
| ORM | Prisma | 5 | Type-safe, migration-based, readable schema |
| Vector Database | Qdrant | 1.9 | Fast ANN search, filtering, local + cloud options |
| Cache / Queue | Redis (Upstash or self-hosted) | 7 | Session cache, BullMQ job queues, pub/sub for real-time |
| Job Queue | BullMQ | 5 | Redis-backed, delayed jobs, retry logic |
| AI API | Claude API (Anthropic) | claude-3-5-sonnet | Proposals, profile rewriting, chat assist, coaching |
| Auth | NextAuth.js (Auth.js v5) | 5 | Google + email magic link, JWT + session |
| Payments | Stripe | Latest | Subscription tiers + usage billing |
| Email | Resend | Latest | Transactional emails, weekly digest |
| Chrome Extension | Manifest V3 | — | Job scraping, proposals sync, chat assist sidebar |
| File Storage | Supabase Storage (or S3) | — | Portfolio images, work sample attachments |
| Monitoring | Sentry | — | Error tracking frontend + backend |
| Deployment | Vercel (Next.js) + Railway (NestJS) | — | Zero-config frontend, easy backend scaling |

### 2.1 Monorepo Structure

```
upxl/
├── apps/
│   ├── web/                    # Next.js 15 frontend
│   ├── api/                    # NestJS backend
│   └── extension/              # Chrome Extension MV3
├── packages/
│   ├── database/               # Prisma schema + migrations
│   ├── types/                  # Shared TypeScript types
│   ├── utils/                  # Shared utilities (vetting score, etc.)
│   └── ai-prompts/             # All Claude prompt templates
├── docker-compose.yml          # Local Postgres + Redis + Qdrant
├── turbo.json                  # Turborepo config
└── package.json
```

Use **Turborepo** for task orchestration. All packages share the `@upxl/*` namespace.

---

## 3. High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                          USER INTERFACES                             │
│                                                                      │
│  ┌─────────────────────┐    ┌──────────────────────────────────┐    │
│  │   Next.js Web App   │    │    Chrome Extension (MV3)        │    │
│  │  (App Router + RSC) │    │  content scripts + popup + SW    │    │
│  └──────────┬──────────┘    └──────────────┬───────────────────┘    │
│             │                              │                         │
└─────────────┼──────────────────────────────┼─────────────────────────┘
              │  HTTPS / REST                │  HTTPS + chrome.storage
              ▼                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         NestJS API (REST)                            │
│                                                                      │
│  Auth  │  Profile  │  Jobs  │  Proposals  │  CRM  │  Analytics  │   │
│  Chat  │  AI/RAG   │  Sync  │  Coaching   │  Team │  Billing    │   │
│                                                                      │
└──────┬──────────┬──────────┬──────────────┬──────────────┬──────────┘
       │          │          │              │              │
       ▼          ▼          ▼              ▼              ▼
   PostgreSQL   Qdrant     Redis        Claude API    Stripe / Resend
   (primary)   (vectors)  (cache+queue) (AI layer)   (billing+email)
```

### 3.1 Data Flow: Chrome Extension → CRM

```
Extension scrapes job page
        │
        ▼
POST /api/jobs/clip  (with auth token stored in chrome.storage)
        │
        ▼
NestJS validates + enriches + calculates vetting score
        │
        ▼
Saves to PostgreSQL (jobs table, status='clipped')
        │
        ▼
WebSocket push to Next.js CRM board (new card appears in "Submitted")
```

### 3.2 Data Flow: Proposal Generation (RAG)

```
User requests proposal for job_id
        │
        ▼
NestJS fetches job record from PostgreSQL
        │
        ▼
Qdrant query: find user's top 5 past winning proposals
             (semantic search on proposal_embeddings collection)
        │
        ▼
Build RAG context: job description + 5 winning examples + user profile
        │
        ▼
Claude API: generate proposal in user's voice
        │
        ▼
Return draft → user reviews → saves to proposals table
```

---

## 4. Upwork Intelligence Layer (Domain Knowledge)

> **Critical:** All numbers in this section come from verified 2026 data. Engineers must encode these exact values in the scoring algorithms. Do not adjust them without updating this document.

### 4.1 Algorithm Ranking Factor Weights

These weights control how UPXL scores profile completeness and how the AI Coach prioritizes recommendations.

| Factor | Weight Range | UPXL Score Multiplier |
|---|---|---|
| Job Success Score (JSS) | 25–30% | `jss_score * 0.275` |
| Relevance (keyword + skill match) | 20–25% | `relevance_score * 0.225` |
| Availability & Response Rate | 15–20% | `availability_score * 0.175` |
| Earnings & Transaction History | 10–15% | `earnings_score * 0.125` |
| Profile Completeness | 10–15% | `completeness_score * 0.125` |
| Client Reviews & Ratings | 10–15% | `reviews_score * 0.125` |

Source: Vollna Blog, GigUpHQ, Jobbers.io (2026 algorithm analyses)

### 4.2 JSS Tier Effects (For Profile Score Engine)

| JSS Range | Algorithmic Effect | UPXL Badge |
|---|---|---|
| 90–100% | Maximum impressions, invite frequency, proposal ranking | 🟢 Top Tier |
| 80–89% | Moderate visibility, significantly fewer invites | 🟡 Mid Tier |
| Below 80% | Platform-imposed visibility restrictions | 🔴 At Risk |

**Rule encoded in `profile-score.service.ts`:** If `jss < 80`, set profile score ceiling at 60/100 regardless of other factors, and surface a critical alert to the user.

### 4.3 Client Vetting Score Formula

This is the core algorithm for the GO/REVIEW/SKIP decision. Used in both the Chrome extension and the web app.

```typescript
// packages/utils/src/vetting-score.ts

export interface ClientVettingInput {
  paymentVerified: boolean;
  hireRate: number;        // 0.0 to 1.0
  totalSpent: number;      // USD
  proposalsCount: number;  // number of proposals already submitted
}

export interface VettingResult {
  score: number;           // 0–100
  decision: 'GO' | 'REVIEW' | 'SKIP';
  breakdown: {
    paymentScore: number;   // max 30
    hireRateScore: number;  // max 30
    spentScore: number;     // max 20
    competitionScore: number; // max 20
  };
  flags: string[];         // human-readable warnings
}

export function calculateVettingScore(input: ClientVettingInput): VettingResult {
  const flags: string[] = [];

  // Payment Verified: +30 or 0 (hard gate)
  const paymentScore = input.paymentVerified ? 30 : 0;
  if (!input.paymentVerified) flags.push('Payment not verified — high risk of non-payment');

  // Hire Rate: 0–30 (linear, capped at 1.0)
  const hireRateScore = Math.min(30, Math.round(input.hireRate * 30));
  if (input.hireRate < 0.40) flags.push(`Hire rate ${(input.hireRate * 100).toFixed(0)}% is below the 40% minimum threshold`);

  // Total Spent: 0–20 (capped at $10,000 spent = full 20 points)
  const spentScore = Math.min(20, Math.round((input.totalSpent / 10000) * 20));
  if (input.totalSpent < 1000) flags.push('Client has spent less than $1,000 on Upwork — unproven hiring history');

  // Competition (proposals already submitted): 0–20
  let competitionScore: number;
  if (input.proposalsCount <= 5)       competitionScore = 20;
  else if (input.proposalsCount <= 10) competitionScore = 15;
  else if (input.proposalsCount <= 20) competitionScore = 10;
  else                                  competitionScore = 5;

  if (input.proposalsCount > 20) flags.push(`${input.proposalsCount} proposals already submitted — high competition`);

  const score = paymentScore + hireRateScore + spentScore + competitionScore;

  let decision: VettingResult['decision'];
  if (!input.paymentVerified || input.hireRate < 0.40) {
    decision = 'SKIP';
  } else if (score >= 70) {
    decision = 'GO';
  } else if (score >= 45) {
    decision = 'REVIEW';
  } else {
    decision = 'SKIP';
  }

  return {
    score,
    decision,
    breakdown: { paymentScore, hireRateScore, spentScore, competitionScore },
    flags,
  };
}
```

### 4.4 Proposal Quality Scoring Rules

Encode these rules in `proposal-scorer.service.ts`. Used both for pre-submit quality check and for A/B analytics.

| Rule | Implementation | Score Impact |
|---|---|---|
| Contains forbidden opener phrases | String match list | −25 points |
| First 150 chars reference job-specific detail | Claude API check | +20 points |
| Contains a number/result in proof section | Regex: `/\d+[%x$KM]?/` | +15 points |
| Word count in appropriate range for budget | Budget tier lookup | +10 points |
| Ends with a specific question | Ends with `?` in final sentence | +10 points |
| Contains work sample reference | `hasWorkSample: boolean` | +15 points |
| Submitted within 60 minutes of posting | `Date.now() - jobPostedAt < 3600000` | +10 points |

**Forbidden opener phrases** (reject if proposal starts with any of these):
```typescript
export const FORBIDDEN_OPENERS = [
  'i am a skilled',
  'i am an experienced',
  'i am a passionate',
  'i have x years',
  'with x years of experience',
  'hello! my name is',
  'hi, i am',
  'i am confident i can help',
  'i have read your job description',
  'looking forward to hearing from you',
  'please check my portfolio',
  'i am an expert in',
  'are you looking for',
];
```

### 4.5 Platform Statistics (Encode as Constants)

```typescript
// packages/utils/src/upwork-constants.ts

export const UPWORK_CONSTANTS = {
  CONNECT_COST_USD: 0.15,
  STANDARD_PROPOSAL_CONNECTS: 6,
  BOOST_CONNECTS_MIN: 6,
  BOOST_CONNECTS_MAX: 40,
  AVG_WIN_RATE: 0.08,           // 8% industry average
  AVG_PROPOSAL_TO_HIRE: 12,     // 12:1 ratio
  AVG_PROPOSALS_PER_JOB: 12.5,  // 10–15 range midpoint
  TIMING_BOOST_WINDOW_MS: 3_600_000,   // 60 minutes → +5–10 reply rate points
  TIMING_ACCEPTABLE_MS:  86_400_000,   // 24 hours
  TIMING_AVOID_MS:       172_800_000,  // 48 hours (diminishing returns)
  WORK_SAMPLE_REPLY_LIFT: 0.35, // +35% reply rate with targeted work sample
  NICHE_PREFERENCE_RATE: 0.68,  // 68% of clients prefer niche experts
  HIGH_VALUE_JOB_THRESHOLD: 1000,       // $1K+ = top 32% of jobs
  MIN_HIRE_RATE: 0.40,                  // Hard gate: skip if below 40%
  TARGET_REPLY_RATE: 0.10,              // 10%+ reply rate target
  TARGET_INTERVIEW_RATE: 0.03,          // 3%+ interview rate target
  TARGET_OFFER_FROM_INTERVIEW: 0.30,    // 30%+ offer rate from interviews
  PROFILE_VIEWS_TARGET_MONTHLY: 100,
  PROFILE_IMPRESSIONS_TARGET_MONTHLY: 300,
  AI_SKILL_GROWTH_YOY: 1.09,            // +109% YoY AI skill demand
  JSS_MIN_FOR_VISIBILITY: 0.80,         // Below 80% = restricted visibility
  JSS_TOP_TIER: 2.25,                   // 90%+ = maximum algorithm favor
} as const;
```

### 4.6 Proposal Length by Budget Tier

```typescript
export const PROPOSAL_LENGTH_GUIDE: Record<string, { min: number; max: number }> = {
  'under_500':    { min: 100, max: 150 },
  '500_2000':     { min: 150, max: 250 },
  '2000_10000':   { min: 200, max: 300 },
  '10000_plus':   { min: 250, max: 350 }, // + always offer discovery call
};
```

### 4.7 Boost Decision Logic

```typescript
// packages/utils/src/boost-decision.ts

export function shouldBoost(params: {
  isExactNicheMatch: boolean;
  projectValueUSD: number;
  clientHireRate: number;
  paymentVerified: boolean;
  proposalIsPersonalized: boolean;
}): { boost: boolean; reason: string } {
  if (!params.isExactNicheMatch)
    return { boost: false, reason: 'Not exact niche — standard proposal' };
  if (params.projectValueUSD < 2000)
    return { boost: false, reason: 'Project value under $2,000 — boost ROI too low' };
  if (!params.paymentVerified || params.clientHireRate < 0.40)
    return { boost: false, reason: 'Client fails Tier 1 vetting — skip entirely' };
  if (!params.proposalIsPersonalized)
    return { boost: false, reason: 'Proposal not personalized — improve before boosting' };
  return { boost: true, reason: 'All boost conditions met — allocate 15–20 extra connects' };
}
```

---

## 5. PostgreSQL Database Schema

All tables use UUIDs as primary keys. All timestamps are `TIMESTAMPTZ` with UTC. Use Prisma for migrations.

### 5.1 Users & Workspaces

```sql
-- Workspaces (one per subscription — supports agency multi-seat)
CREATE TABLE workspaces (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  slug          TEXT UNIQUE NOT NULL,
  plan          TEXT NOT NULL DEFAULT 'free',         -- free | solo_pro | agency | scale
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  subscription_status TEXT DEFAULT 'trialing',       -- trialing | active | past_due | canceled
  seats_limit   INT NOT NULL DEFAULT 1,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Users
CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id  UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  email         TEXT UNIQUE NOT NULL,
  name          TEXT,
  avatar_url    TEXT,
  role          TEXT NOT NULL DEFAULT 'bidder',       -- owner | bidder | viewer
  upwork_profile_url TEXT,
  upwork_user_id TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- User settings (per-user Upwork configuration)
CREATE TABLE user_settings (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  hourly_rate_usd     NUMERIC(10,2),
  standard_bid_usd    NUMERIC(10,2),
  boosted_bid_usd     NUMERIC(10,2),
  connects_balance    INT DEFAULT 0,
  cost_per_connect    NUMERIC(6,4) DEFAULT 0.15,
  monthly_budget_usd  NUMERIC(10,2),
  revenue_target_usd  NUMERIC(10,2),
  weekly_proposals_target INT DEFAULT 40,
  reply_rate_target   NUMERIC(5,4) DEFAULT 0.10,       -- 10%
  win_rate_target     NUMERIC(5,4) DEFAULT 0.08,        -- 8%
  upwork_fee_tier1    NUMERIC(5,4) DEFAULT 0.20,        -- 20% on first $500
  upwork_fee_tier2    NUMERIC(5,4) DEFAULT 0.10,        -- 10% on $500–$10K
  upwork_fee_tier3    NUMERIC(5,4) DEFAULT 0.05,        -- 5% above $10K
  tax_rate            NUMERIC(5,4) DEFAULT 0.00,
  jss_score           NUMERIC(5,4),                     -- 0.0–1.0
  is_top_rated        BOOLEAN DEFAULT FALSE,
  available_now       BOOLEAN DEFAULT TRUE,
  timezone            TEXT DEFAULT 'UTC',
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);
```

### 5.2 Profile Engine

```sql
-- Upwork profile snapshots (versioned for A/B testing)
CREATE TABLE profiles (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  version         INT NOT NULL DEFAULT 1,
  is_active       BOOLEAN DEFAULT TRUE,
  title           TEXT,
  overview        TEXT,
  hourly_rate     NUMERIC(10,2),
  skills          JSONB DEFAULT '[]',                  -- array of skill tag strings
  jss_score       NUMERIC(5,4),
  is_top_rated    BOOLEAN DEFAULT FALSE,
  ai_score        INT,                                 -- 0–100 UPXL profile score
  ai_score_breakdown JSONB,                            -- { title, overview, skills, portfolio, completeness }
  keyword_gaps    JSONB DEFAULT '[]',                  -- missing keywords vs. competitors
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Portfolio items
CREATE TABLE portfolio_items (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  description     TEXT,
  problem_statement TEXT,
  result_with_number TEXT,                             -- e.g. "Reduced load time by 40%"
  skills_used     JSONB DEFAULT '[]',
  image_url       TEXT,
  project_url     TEXT,
  is_active       BOOLEAN DEFAULT TRUE,
  sort_order      INT DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Profile score history (for tracking improvement over time)
CREATE TABLE profile_score_history (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  score           INT NOT NULL,
  breakdown       JSONB NOT NULL,
  recorded_at     TIMESTAMPTZ DEFAULT NOW()
);
```

### 5.3 Jobs & Client Vetting

```sql
-- Jobs (sourced from Chrome extension clip or proposals page sync)
CREATE TABLE jobs (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID REFERENCES users(id) ON DELETE CASCADE,
  workspace_id        UUID REFERENCES workspaces(id) ON DELETE CASCADE,

  -- Job data
  title               TEXT NOT NULL,
  url                 TEXT NOT NULL,
  description         TEXT,
  budget_usd          NUMERIC(10,2),
  contract_type       TEXT DEFAULT 'fixed',            -- fixed | hourly
  skills              JSONB DEFAULT '[]',
  source              TEXT DEFAULT 'job_search',       -- job_search | invitation | referral | direct

  -- Client data
  client_country      TEXT,
  client_hire_rate    NUMERIC(5,4),                    -- 0.0–1.0
  client_total_spent  NUMERIC(12,2),
  payment_verified    BOOLEAN DEFAULT FALSE,
  proposals_count     INT,                             -- number of proposals already submitted

  -- Vetting
  vetting_score       INT,                             -- 0–100
  vetting_decision    TEXT,                            -- GO | REVIEW | SKIP
  vetting_flags       JSONB DEFAULT '[]',              -- array of warning strings
  vetting_breakdown   JSONB,                           -- { paymentScore, hireRateScore, spentScore, competitionScore }

  -- Proposal data
  my_bid_usd          NUMERIC(10,2),
  connects_used       INT DEFAULT 6,
  boosted             BOOLEAN DEFAULT FALSE,
  niche               TEXT,
  date_applied        DATE,

  -- Status tracking
  status              TEXT DEFAULT 'clipped',
  -- clipped | submitted | viewed | replied | interview | offer | won | lost | archived

  -- Timestamps
  job_posted_at       TIMESTAMPTZ,
  applied_at          TIMESTAMPTZ,
  clipped_at          TIMESTAMPTZ DEFAULT NOW(),
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(user_id, url)
);

CREATE INDEX idx_jobs_user_status ON jobs(user_id, status);
CREATE INDEX idx_jobs_workspace ON jobs(workspace_id);
CREATE INDEX idx_jobs_date_applied ON jobs(date_applied DESC);
```

### 5.4 Proposals

```sql
-- Proposals (linked to a job)
CREATE TABLE proposals (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id          UUID REFERENCES jobs(id) ON DELETE CASCADE,
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  version         INT NOT NULL DEFAULT 1,              -- for A/B tracking

  -- Content
  body            TEXT NOT NULL,
  hook_text       TEXT,                                -- extracted first 150 chars
  bid_amount_usd  NUMERIC(10,2),
  work_sample_id  UUID REFERENCES portfolio_items(id),

  -- Quality
  quality_score   INT,                                 -- 0–100 UPXL proposal score
  quality_flags   JSONB DEFAULT '[]',                  -- issues detected
  word_count      INT,
  has_work_sample BOOLEAN DEFAULT FALSE,
  has_question    BOOLEAN DEFAULT FALSE,
  has_number      BOOLEAN DEFAULT FALSE,
  forbidden_phrase_found TEXT,                         -- which phrase triggered the alert

  -- Generation metadata
  generated_by    TEXT DEFAULT 'human',                -- human | ai | ai_edited
  rag_context_ids JSONB DEFAULT '[]',                  -- Qdrant point IDs used for RAG
  prompt_version  TEXT,

  -- Outcome tracking
  was_submitted   BOOLEAN DEFAULT FALSE,
  submitted_at    TIMESTAMPTZ,
  view_count      INT DEFAULT 0,
  reply_received  BOOLEAN DEFAULT FALSE,
  outcome         TEXT,                                -- won | lost | no_reply | archived

  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Winning proposals are indexed into Qdrant for RAG
-- See Section 6 for the Qdrant schema
```

### 5.5 CRM & Deal Pipeline

```sql
-- CRM deals (one per job, tracks full lifecycle)
CREATE TABLE deals (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id          UUID UNIQUE REFERENCES jobs(id) ON DELETE CASCADE,
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  workspace_id    UUID REFERENCES workspaces(id) ON DELETE CASCADE,

  -- Pipeline stage
  stage           TEXT NOT NULL DEFAULT 'submitted',
  -- submitted | viewed | replied | interview | offer | won | lost

  -- Financial
  offer_amount_usd    NUMERIC(10,2),
  contract_amount_usd NUMERIC(10,2),
  upwork_fee_usd      NUMERIC(10,2),
  net_income_usd      NUMERIC(10,2),

  -- Timeline
  reply_date          DATE,
  interview_date      DATE,
  offer_date          DATE,
  contract_start_date DATE,
  contract_end_date   DATE,

  -- Notes & context
  notes           TEXT,
  follow_up_sent  BOOLEAN DEFAULT FALSE,
  follow_up_date  DATE,
  follow_up_count INT DEFAULT 0,

  -- Assigned team member (agency mode)
  assigned_to     UUID REFERENCES users(id),

  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Deal timeline events (audit log for CRM)
CREATE TABLE deal_events (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id         UUID REFERENCES deals(id) ON DELETE CASCADE,
  user_id         UUID REFERENCES users(id),
  event_type      TEXT NOT NULL,
  -- stage_change | message_received | message_sent | note_added | follow_up_sent | contract_awarded
  from_stage      TEXT,
  to_stage        TEXT,
  metadata        JSONB DEFAULT '{}',
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_deal_events_deal ON deal_events(deal_id, created_at DESC);
```

### 5.6 Chat Messages

```sql
-- Messages captured from Upwork chat by the extension
CREATE TABLE chat_messages (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id         UUID REFERENCES deals(id) ON DELETE CASCADE,
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  direction       TEXT NOT NULL,                       -- inbound | outbound
  body            TEXT NOT NULL,
  intent          TEXT,
  -- negotiation | timeline_question | technical_question | scope_change | general
  ai_reply_draft  TEXT,                                -- suggested reply from Claude
  was_sent        BOOLEAN DEFAULT FALSE,
  upwork_message_id TEXT,
  sent_at         TIMESTAMPTZ DEFAULT NOW(),
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_chat_messages_deal ON chat_messages(deal_id, sent_at ASC);
```

### 5.7 Revenue & Analytics

```sql
-- Weekly KPI snapshots (calculated by background job every Monday)
CREATE TABLE weekly_kpis (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID REFERENCES users(id) ON DELETE CASCADE,
  week_start          DATE NOT NULL,
  proposals_sent      INT DEFAULT 0,
  proposals_viewed    INT DEFAULT 0,
  replies_received    INT DEFAULT 0,
  interviews_held     INT DEFAULT 0,
  offers_received     INT DEFAULT 0,
  contracts_won       INT DEFAULT 0,
  connects_spent      INT DEFAULT 0,
  revenue_usd         NUMERIC(10,2) DEFAULT 0,
  net_revenue_usd     NUMERIC(10,2) DEFAULT 0,
  view_rate           NUMERIC(5,4),
  reply_rate          NUMERIC(5,4),
  interview_rate      NUMERIC(5,4),
  offer_rate          NUMERIC(5,4),
  win_rate            NUMERIC(5,4),
  cost_per_connect    NUMERIC(10,4),
  revenue_per_connect NUMERIC(10,4),
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, week_start)
);

-- Upwork connects log
CREATE TABLE connects_log (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  job_id          UUID REFERENCES jobs(id),
  connects_used   INT NOT NULL,
  boosted         BOOLEAN DEFAULT FALSE,
  purpose         TEXT,                                -- proposal | boost | message
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
```

### 5.8 Clients Database

```sql
-- Client records (built from completed deals)
CREATE TABLE clients (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID REFERENCES users(id) ON DELETE CASCADE,
  workspace_id        UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  name                TEXT,
  company             TEXT,
  country             TEXT,
  upwork_client_id    TEXT,
  email               TEXT,
  total_paid_usd      NUMERIC(12,2) DEFAULT 0,
  total_contracts     INT DEFAULT 0,
  avg_rating          NUMERIC(3,2),
  last_contract_date  DATE,
  health_score        INT,                             -- 0–100 (churn risk / upsell signal)
  notes               TEXT,
  tags                JSONB DEFAULT '[]',
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);
```

### 5.9 Team / Agency

```sql
-- Shared proposal library
CREATE TABLE proposal_templates (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id    UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  created_by      UUID REFERENCES users(id),
  title           TEXT NOT NULL,
  body            TEXT NOT NULL,
  niche           TEXT,
  tags            JSONB DEFAULT '[]',
  use_count       INT DEFAULT 0,
  win_count       INT DEFAULT 0,
  is_approved     BOOLEAN DEFAULT FALSE,
  approved_by     UUID REFERENCES users(id),
  approved_at     TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 6. Qdrant Vector DB Collections

Qdrant stores vector embeddings for semantic search. We use **OpenAI `text-embedding-3-small`** (1536 dimensions) or **Cohere `embed-multilingual-v3.0`** (1024 dimensions) for all embeddings. Choose one and configure in `packages/ai-prompts/src/embeddings.ts`.

### 6.1 Collection: `proposal_embeddings`

Stores winning proposals for RAG retrieval. A proposal is indexed here only when `outcome = 'won'`.

```json
{
  "collection_name": "proposal_embeddings",
  "vectors": {
    "size": 1536,
    "distance": "Cosine"
  },
  "payload_schema": {
    "user_id": "keyword",
    "job_niche": "keyword",
    "job_budget_tier": "keyword",
    "contract_type": "keyword",
    "quality_score": "integer",
    "bid_amount_usd": "float",
    "reply_received": "bool",
    "outcome": "keyword",
    "word_count": "integer",
    "created_at": "datetime"
  }
}
```

**What is embedded:** `job.title + " " + job.description + " " + proposal.body` (concatenated, max 8000 tokens, truncated if needed)

**RAG query at proposal generation time:**
```typescript
// apps/api/src/rag/rag.service.ts

async findSimilarWinningProposals(
  userId: string,
  jobDescription: string,
  topK = 5
): Promise<SimilarProposal[]> {
  const embedding = await this.embed(jobDescription);

  return this.qdrant.search('proposal_embeddings', {
    vector: embedding,
    limit: topK,
    filter: {
      must: [
        { key: 'user_id',  match: { value: userId } },
        { key: 'outcome',  match: { value: 'won' } },
        { key: 'quality_score', range: { gte: 70 } },
      ],
    },
    with_payload: true,
  });
}
```

### 6.2 Collection: `job_embeddings`

Stores job descriptions for deduplication and "similar jobs you applied to" feature.

```json
{
  "collection_name": "job_embeddings",
  "vectors": {
    "size": 1536,
    "distance": "Cosine"
  },
  "payload_schema": {
    "user_id": "keyword",
    "job_id": "keyword",
    "niche": "keyword",
    "budget_usd": "float",
    "vetting_score": "integer",
    "status": "keyword"
  }
}
```

### 6.3 Collection: `profile_versions`

Stores profile overview versions for similarity analysis and A/B tracking.

```json
{
  "collection_name": "profile_versions",
  "vectors": {
    "size": 1536,
    "distance": "Cosine"
  },
  "payload_schema": {
    "user_id": "keyword",
    "profile_id": "keyword",
    "ai_score": "integer",
    "is_active": "bool",
    "created_at": "datetime"
  }
}
```

---

## 7. Redis Architecture

Redis is used for three purposes: caching, job queues (BullMQ), and pub/sub for real-time updates to the frontend.

### 7.1 Cache Keys

```typescript
// packages/utils/src/cache-keys.ts

export const CacheKeys = {
  // User session data (TTL: 15 minutes)
  userSession:    (userId: string) => `session:${userId}`,

  // Profile score (TTL: 1 hour — recomputed on profile save)
  profileScore:   (userId: string) => `profile_score:${userId}`,

  // Vetting score for a job URL (TTL: 6 hours)
  vettingScore:   (userId: string, jobUrl: string) =>
                    `vetting:${userId}:${Buffer.from(jobUrl).toString('base64').slice(0,32)}`,

  // Weekly KPIs (TTL: 1 hour)
  weeklyKpis:     (userId: string) => `kpis:weekly:${userId}`,

  // Connect balance (TTL: 30 minutes)
  connectBalance: (userId: string) => `connects:${userId}`,

  // Rate limit: proposal generation (per user per minute)
  proposalRateLimit: (userId: string) => `ratelimit:proposal:${userId}`,

  // Extension auth token validation cache (TTL: 5 minutes)
  extensionToken: (token: string) => `ext_token:${token}`,
} as const;

export const CacheTTL = {
  SESSION:          60 * 15,        // 15 minutes
  PROFILE_SCORE:    60 * 60,        // 1 hour
  VETTING_SCORE:    60 * 60 * 6,    // 6 hours
  WEEKLY_KPIS:      60 * 60,        // 1 hour
  CONNECT_BALANCE:  60 * 30,        // 30 minutes
  EXTENSION_TOKEN:  60 * 5,         // 5 minutes
} as const;
```

### 7.2 BullMQ Queues

```typescript
// apps/api/src/queues/queue.constants.ts

export const QUEUES = {
  PROPOSAL_GENERATION:  'proposal-generation',   // AI proposal gen (heavy, rate-limited)
  PROFILE_SCORE:        'profile-score',          // AI profile scoring
  PROPOSALS_SYNC:       'proposals-sync',         // Scrape /ab/proposals page data
  WEEKLY_KPIS:          'weekly-kpis',            // Every Monday 00:01 UTC
  FOLLOW_UP_CHECK:      'follow-up-check',        // Every day 09:00 UTC
  EMBEDDING_INDEX:      'embedding-index',        // Index winning proposal into Qdrant
  EMAIL_DIGEST:         'email-digest',           // Weekly summary emails
} as const;

// Queue concurrency limits (to manage Claude API rate limits)
export const QUEUE_CONCURRENCY = {
  PROPOSAL_GENERATION: 3,   // max 3 concurrent AI proposal generations
  PROFILE_SCORE: 2,
  EMBEDDING_INDEX: 5,
} as const;
```

### 7.3 Pub/Sub Channels (Real-time)

```typescript
export const PubSubChannels = {
  // Notify the web app CRM board when a new job is clipped
  JOB_CLIPPED:        (userId: string) => `job_clipped:${userId}`,

  // Notify when a proposal draft is ready from the queue
  PROPOSAL_READY:     (userId: string) => `proposal_ready:${userId}`,

  // Notify when proposals page sync completes
  SYNC_COMPLETE:      (userId: string) => `sync_complete:${userId}`,
} as const;
```

---

## 8. RAG Pipeline — Proposal Engine

The proposal generation engine is the most technically complex part of UPXL. It uses Retrieval-Augmented Generation to produce proposals in the user's own voice by grounding Claude on their past winning proposals.

### 8.1 Pipeline Steps

```
Step 1: User clicks "Generate Proposal" for job_id
        │
        ▼
Step 2: API validates job exists and user has enough quota
        │
        ▼
Step 3: Fetch job record from PostgreSQL
        │
        ▼
Step 4: Embed job description → Qdrant query → retrieve top 5 winning proposals
        │
        ▼
Step 5: Fetch full proposal texts from PostgreSQL (by IDs from Qdrant payload)
        │
        ▼
Step 6: Fetch user profile (title, overview, skills, settings)
        │
        ▼
Step 7: Build RAG context (system prompt + examples + job + profile)
        │
        ▼
Step 8: Claude API call (claude-3-5-sonnet, streaming)
        │
        ▼
Step 9: Score the generated proposal (quality scorer)
        │
        ▼
Step 10: Save draft to proposals table with generated_by='ai', rag_context_ids=[...]
         │
         ▼
Step 11: Return streamed response to frontend (or BullMQ result)
```

### 8.2 RAG System Prompt

```typescript
// packages/ai-prompts/src/proposal-generation.ts

export function buildProposalSystemPrompt(params: {
  userProfile: { title: string; overview: string; skills: string[] };
  userSettings: { hourly_rate_usd: number; jss_score: number; is_top_rated: boolean };
}): string {
  return `You are a proposal writer for a highly skilled Upwork freelancer.

FREELANCER PROFILE:
- Title: ${params.userProfile.title}
- Hourly Rate: $${params.userSettings.hourly_rate_usd}/hr
- JSS: ${(params.userSettings.jss_score * 100).toFixed(0)}% (${params.userSettings.is_top_rated ? 'Top Rated' : 'Standard'})
- Skills: ${params.userProfile.skills.join(', ')}

YOUR WRITING RULES (non-negotiable):
1. NEVER open with "I am", "I have", "Hi", "Hello", or the freelancer's name
2. Line 1 MUST reference a specific detail from the job description
3. The proposal MUST include one proof point with a number/metric
4. End with a specific question that cannot be answered without reading the job post
5. Length must match the budget tier (see budget in user message)
6. NEVER use: "I am confident I can help", "I have read your job description carefully",
   "Looking forward to hearing from you", "Please check my portfolio for examples"
7. Write in first person, naturally, NOT like an AI template
8. The proposal should sound like this specific freelancer based on the examples provided`;
}

export function buildProposalUserMessage(params: {
  jobTitle: string;
  jobDescription: string;
  budgetUsd: number | null;
  contractType: string;
  winningExamples: Array<{ body: string; jobTitle: string }>;
}): string {
  const budgetTier = getBudgetTier(params.budgetUsd);
  const lengthGuide = PROPOSAL_LENGTH_GUIDE[budgetTier];

  const examplesSection = params.winningExamples.length > 0
    ? `PAST WINNING PROPOSALS (write in this style and voice — do NOT copy content):
${params.winningExamples.map((e, i) =>
  `--- Example ${i + 1} (job: "${e.jobTitle}") ---\n${e.body}\n`
).join('\n')}`
    : 'No past proposals available — infer writing style from the profile overview.';

  return `${examplesSection}

JOB TO WRITE FOR:
Title: ${params.jobTitle}
Budget: ${params.budgetUsd ? `$${params.budgetUsd}` : 'Not specified'} (${params.contractType})
Target length: ${lengthGuide.min}–${lengthGuide.max} words

Description:
${params.jobDescription.slice(0, 3000)}

Write one complete proposal now. Output the proposal text only — no intro, no explanation.`;
}
```

### 8.3 Embedding Service

```typescript
// apps/api/src/rag/embedding.service.ts

import Anthropic from '@anthropic-ai/sdk';
// Note: Use OpenAI embeddings or Cohere — Claude API does not offer an embedding endpoint.
// Switch to OpenAI text-embedding-3-small:

import OpenAI from 'openai';

@Injectable()
export class EmbeddingService {
  private openai: OpenAI;

  constructor() {
    this.openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  async embed(text: string): Promise<number[]> {
    const response = await this.openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: text.slice(0, 8000),  // hard truncation
    });
    return response.data[0].embedding;
  }

  async embedBatch(texts: string[]): Promise<number[][]> {
    const response = await this.openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: texts.map(t => t.slice(0, 8000)),
    });
    return response.data.map(d => d.embedding);
  }
}
```

---

## 9. AI Integration — Claude API

All Claude API calls go through a single `ClaudeService` in `apps/api/src/ai/claude.service.ts`. This centralizes rate limiting, retry logic, and cost tracking.

### 9.1 Use Cases & Models

| Use Case | Model | Max Tokens | Streaming |
|---|---|---|---|
| Proposal generation | claude-3-5-sonnet-20241022 | 800 | Yes |
| Profile title rewrite | claude-3-5-haiku-20241022 | 150 | No |
| Profile overview rewrite | claude-3-5-sonnet-20241022 | 600 | No |
| Chat message intent classification | claude-3-5-haiku-20241022 | 50 | No |
| Chat reply suggestion | claude-3-5-sonnet-20241022 | 400 | Yes |
| Profile score analysis | claude-3-5-sonnet-20241022 | 500 | No |
| Proposal quality score | claude-3-5-haiku-20241022 | 200 | No |
| AI Coach diagnosis | claude-3-5-sonnet-20241022 | 1000 | No |
| Weekly digest narrative | claude-3-5-haiku-20241022 | 300 | No |

### 9.2 Chat Assist — Intent Classification Prompt

```typescript
// packages/ai-prompts/src/chat-assist.ts

export const CHAT_INTENT_PROMPT = `Classify the intent of this Upwork client message.
Return ONLY a JSON object: { "intent": "<intent>", "urgency": "<low|medium|high>" }

Intents:
- "negotiation"       (asking about rate, price, budget)
- "timeline"          (asking about delivery time, deadlines, milestones)
- "technical"         (asking about approach, tools, architecture)
- "scope_change"      (adding or removing requirements)
- "availability"      (asking if you can start now)
- "interview_request" (asking to schedule a call)
- "general"           (anything else)

Message: `;

export function buildChatReplyPrompt(params: {
  clientMessage: string;
  intent: string;
  proposalBid: number;
  proposalBody: string;
  jobTitle: string;
  jobDescription: string;
  userSettings: { hourly_rate_usd: number; jss_score: number };
}): string {
  return `You are helping a Top Rated Upwork freelancer respond to a client message.

CONTEXT:
- Job: ${params.jobTitle}
- Original bid: $${params.proposalBid}
- Freelancer's hourly rate: $${params.userSettings.hourly_rate_usd}/hr
- Freelancer's JSS: ${(params.userSettings.jss_score * 100).toFixed(0)}%
- Detected intent: ${params.intent}

ORIGINAL PROPOSAL SUBMITTED:
${params.proposalBody.slice(0, 500)}

JOB DESCRIPTION:
${params.jobDescription.slice(0, 500)}

CLIENT MESSAGE:
${params.clientMessage}

NEGOTIATION RULES (if intent = "negotiation"):
- Never drop price without removing scope
- Use JSS/Top Rated status as a negotiation anchor
- For $10K+ projects, offer milestone-based payment
- If client pushes back hard, offer a smaller paid discovery engagement first

Write a natural, professional reply. 2–4 sentences. No greetings. No sign-off.
Output the reply text only.`;
}
```

### 9.3 Profile Score Analysis Prompt

```typescript
export function buildProfileScorePrompt(profile: {
  title: string;
  overview: string;
  skills: string[];
  portfolioCount: number;
  hasPhoto: boolean;
  hasCertifications: boolean;
  jssScore: number;
}): string {
  return `Score this Upwork freelancer profile on a scale of 0–100.

Return a JSON object with this exact structure:
{
  "total_score": <0-100>,
  "title_score": <0-20>,
  "overview_score": <0-25>,
  "skills_score": <0-20>,
  "portfolio_score": <0-20>,
  "completeness_score": <0-15>,
  "title_feedback": "<1-2 sentences>",
  "overview_feedback": "<1-2 sentences>",
  "skills_feedback": "<1 sentence>",
  "top_3_improvements": ["<improvement 1>", "<improvement 2>", "<improvement 3>"]
}

SCORING CRITERIA:
Title (0–20): Does it lead with client outcome? Is the primary niche keyword present?
Overview (0–25): Does it open with client pain (not "I am")? First 150 chars compelling?
               Contains proof with a number? Keyword-rich first paragraph?
Skills (0–20): All 15 slots filled? Primary skills first? Mix of broad + specific?
Portfolio (0–20): 3+ items? Each has measurable result? Keyword-rich titles?
Completeness (0–15): Photo, employment history, education, certifications, availability set?

PROFILE:
Title: ${profile.title}
Overview: ${profile.overview}
Skills: ${profile.skills.join(', ')} (${profile.skills.length}/15 filled)
Portfolio items: ${profile.portfolioCount}
Has professional photo: ${profile.hasPhoto}
Has certifications: ${profile.hasCertifications}
JSS: ${(profile.jssScore * 100).toFixed(0)}%`;
}
```

---

## 10. NestJS Backend — All Modules

### 10.1 Module Structure

```
apps/api/src/
├── main.ts
├── app.module.ts
├── auth/
│   ├── auth.module.ts
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── jwt.strategy.ts
│   ├── jwt-auth.guard.ts
│   └── extension-auth.guard.ts         # Separate guard for Chrome extension requests
├── users/
│   ├── users.module.ts
│   ├── users.controller.ts
│   └── users.service.ts
├── profile/
│   ├── profile.module.ts
│   ├── profile.controller.ts
│   └── profile.service.ts
├── jobs/
│   ├── jobs.module.ts
│   ├── jobs.controller.ts              # /jobs — clip, list, update status
│   └── jobs.service.ts
├── proposals/
│   ├── proposals.module.ts
│   ├── proposals.controller.ts
│   └── proposals.service.ts
├── rag/
│   ├── rag.module.ts
│   ├── rag.service.ts                  # Qdrant search + context building
│   └── embedding.service.ts           # Embed text → vector
├── ai/
│   ├── ai.module.ts
│   ├── claude.service.ts              # All Claude API calls
│   └── proposal-scorer.service.ts     # Rule-based + AI quality scoring
├── crm/
│   ├── crm.module.ts
│   ├── crm.controller.ts
│   └── crm.service.ts
├── chat/
│   ├── chat.module.ts
│   ├── chat.controller.ts
│   └── chat.service.ts
├── analytics/
│   ├── analytics.module.ts
│   ├── analytics.controller.ts
│   └── analytics.service.ts
├── clients/
│   ├── clients.module.ts
│   ├── clients.controller.ts
│   └── clients.service.ts
├── team/
│   ├── team.module.ts
│   ├── team.controller.ts
│   └── team.service.ts
├── billing/
│   ├── billing.module.ts
│   ├── billing.controller.ts
│   └── billing.service.ts
├── sync/
│   ├── sync.module.ts
│   ├── sync.controller.ts             # Receives sync payload from extension
│   └── sync.service.ts
├── queues/
│   ├── queue.constants.ts
│   └── processors/
│       ├── proposal-generation.processor.ts
│       ├── profile-score.processor.ts
│       ├── weekly-kpis.processor.ts
│       ├── follow-up.processor.ts
│       ├── embedding-index.processor.ts
│       └── email-digest.processor.ts
├── redis/
│   ├── redis.module.ts
│   └── redis.service.ts
├── prisma/
│   ├── prisma.module.ts
│   └── prisma.service.ts
└── common/
    ├── guards/
    │   ├── workspace-plan.guard.ts     # Checks plan tier for feature access
    │   └── rate-limit.guard.ts
    ├── interceptors/
    │   └── response-transform.interceptor.ts
    └── decorators/
        ├── current-user.decorator.ts
        └── require-plan.decorator.ts
```

### 10.2 Key Controller Endpoints

All routes are prefixed with `/api/v1`.

```typescript
// ── AUTH ──────────────────────────────────────────────────────
POST   /auth/signup                    // email + password signup
POST   /auth/signin                    // email + password signin
POST   /auth/google                    // Google OAuth callback
POST   /auth/refresh                   // refresh JWT
DELETE /auth/signout

// ── EXTENSION AUTH ────────────────────────────────────────────
POST   /auth/extension-token           // issue long-lived token for extension
DELETE /auth/extension-token           // revoke extension token

// ── USERS ─────────────────────────────────────────────────────
GET    /users/me                       // current user + workspace + settings
PATCH  /users/me                       // update name, avatar, timezone
PATCH  /users/me/settings              // update user_settings row
GET    /users/me/connects-balance      // current connects balance (cached)

// ── PROFILE ───────────────────────────────────────────────────
GET    /profile                        // active profile
POST   /profile/score                  // trigger AI scoring (returns job ID, streams via SSE)
GET    /profile/score/history          // profile score history (for trend chart)
POST   /profile/rewrite/title          // AI title rewrite suggestions
POST   /profile/rewrite/overview       // AI overview rewrite (streaming)
GET    /profile/keyword-gaps           // keyword gap analysis
POST   /profile/portfolio              // create portfolio item
PUT    /profile/portfolio/:id          // update portfolio item
DELETE /profile/portfolio/:id          // delete portfolio item

// ── JOBS ──────────────────────────────────────────────────────
POST   /jobs/clip                      // Chrome extension → clip a job
GET    /jobs                           // list jobs (paginated, filterable by status/niche)
GET    /jobs/:id                       // single job detail
PATCH  /jobs/:id                       // update my_bid, connects, niche, boosted
PATCH  /jobs/:id/status                // move status (submitted, viewed, etc.)
DELETE /jobs/:id                       // archive job
POST   /jobs/import-csv                // bulk import from Excel CRM CSV

// ── PROPOSALS ─────────────────────────────────────────────────
POST   /proposals/generate             // trigger RAG proposal generation (returns SSE stream)
GET    /proposals/:jobId               // get proposals for a job (all versions)
POST   /proposals                      // save a proposal draft (human-written)
PATCH  /proposals/:id                  // update proposal body, bid, work_sample
POST   /proposals/:id/score            // re-score a proposal
POST   /proposals/:id/submit           // mark as submitted + update job status
GET    /proposals/:id/score-breakdown  // full quality score breakdown

// ── CRM ───────────────────────────────────────────────────────
GET    /crm/board                      // all deals grouped by stage (Kanban data)
GET    /crm/deals/:id                  // single deal with full timeline
PATCH  /crm/deals/:id/stage            // advance/retreat stage + log event
POST   /crm/deals/:id/notes            // add a note to deal
POST   /crm/deals/:id/follow-up        // log a follow-up sent
GET    /crm/deals/:id/timeline         // all deal_events for this deal

// ── CHAT ──────────────────────────────────────────────────────
POST   /chat/inbound                   // extension sends new client message
GET    /chat/:dealId/messages          // all messages for a deal (chronological)
POST   /chat/classify-intent           // classify a message's intent
POST   /chat/suggest-reply             // generate AI reply for a message (streaming)
PATCH  /chat/messages/:id/sent         // mark a message as sent (after user sends it)

// ── ANALYTICS ─────────────────────────────────────────────────
GET    /analytics/dashboard            // summary stats (connects spent, win rate, revenue)
GET    /analytics/weekly-kpis          // weekly KPI table (last N weeks)
GET    /analytics/funnel               // proposal→interview→offer→win funnel data
GET    /analytics/heatmap              // best day/time to bid (based on reply data)
GET    /analytics/win-rate-by-niche    // win rate breakdown by niche
GET    /analytics/connects-roi         // connects spent vs revenue generated

// ── CLIENTS ───────────────────────────────────────────────────
GET    /clients                        // all clients (with health scores)
GET    /clients/:id                    // single client + all their deals
PATCH  /clients/:id                    // update notes, tags
POST   /clients/:id/note               // add a note

// ── SYNC ──────────────────────────────────────────────────────
POST   /sync/proposals-page            // extension sends scraped /ab/proposals data
POST   /sync/contract-awarded          // extension detected a contract award
GET    /sync/status                    // last sync timestamp

// ── TEAM ──────────────────────────────────────────────────────
GET    /team/members                   // all workspace members
POST   /team/invite                    // send email invite
PATCH  /team/members/:id/role          // change role
DELETE /team/members/:id               // remove member
GET    /team/leaderboard               // bidder performance leaderboard
GET    /team/proposal-templates        // shared template library
POST   /team/proposal-templates        // create template
PATCH  /team/proposal-templates/:id/approve  // owner approves a template

// ── BILLING ───────────────────────────────────────────────────
GET    /billing/plans                  // available plans + pricing
POST   /billing/checkout               // create Stripe checkout session
POST   /billing/portal                 // create Stripe billing portal session
GET    /billing/subscription           // current subscription status
POST   /billing/webhook                // Stripe webhook handler (public)
```

### 10.3 Extension Auth Guard

The Chrome extension authenticates with a separate long-lived token (not the user JWT). This allows the extension to work persistently without the user having to sign in repeatedly.

```typescript
// apps/api/src/auth/extension-auth.guard.ts

@Injectable()
export class ExtensionAuthGuard implements CanActivate {
  constructor(
    private redis: RedisService,
    private prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const token = req.headers['x-extension-token'];
    if (!token) throw new UnauthorizedException('No extension token');

    // Check Redis cache first (TTL: 5 min)
    const cacheKey = CacheKeys.extensionToken(token);
    const cached = await this.redis.get(cacheKey);
    if (cached) {
      req.user = JSON.parse(cached);
      return true;
    }

    // Fall back to DB lookup
    const record = await this.prisma.extensionToken.findUnique({
      where: { token, revokedAt: null },
      include: { user: { include: { workspace: true, settings: true } } },
    });
    if (!record) throw new UnauthorizedException('Invalid extension token');

    await this.redis.set(cacheKey, JSON.stringify(record.user), 'EX', CacheTTL.EXTENSION_TOKEN);
    req.user = record.user;
    return true;
  }
}
```

---

## 11. Next.js Frontend — All Pages & Components

### 11.1 Route Structure (App Router)

```
apps/web/app/
├── (marketing)/                        # Public marketing pages
│   ├── page.tsx                        # Landing page
│   ├── pricing/page.tsx
│   └── layout.tsx
├── (auth)/                             # Auth flows
│   ├── signin/page.tsx
│   ├── signup/page.tsx
│   └── layout.tsx
├── (app)/                              # Authenticated app (requires session)
│   ├── layout.tsx                      # App shell: sidebar + topbar
│   ├── dashboard/page.tsx              # Overview dashboard
│   ├── profile/
│   │   ├── page.tsx                    # Profile view + score
│   │   └── edit/page.tsx              # Profile editor
│   ├── jobs/
│   │   ├── page.tsx                    # Job list (table view)
│   │   └── [id]/page.tsx              # Job detail + proposal tab
│   ├── crm/
│   │   ├── page.tsx                    # Kanban board
│   │   └── [id]/page.tsx              # Deal detail view
│   ├── proposals/
│   │   ├── page.tsx                    # Proposal list / template library
│   │   └── [id]/page.tsx              # Proposal editor + AI generator
│   ├── chat/
│   │   └── [dealId]/page.tsx          # Chat history + Chat Assist replay
│   ├── analytics/
│   │   ├── page.tsx                    # Analytics dashboard
│   │   └── connects/page.tsx          # Connects ROI detail
│   ├── clients/
│   │   ├── page.tsx                    # Client list
│   │   └── [id]/page.tsx              # Client 360 view
│   ├── team/
│   │   ├── page.tsx                    # Team members + leaderboard
│   │   └── templates/page.tsx         # Shared proposal templates
│   ├── settings/
│   │   ├── page.tsx                    # User settings (rate, connects, targets)
│   │   └── billing/page.tsx           # Subscription management
│   └── onboarding/
│       └── page.tsx                    # First-time setup wizard
└── api/                                # Next.js API routes (thin proxies or auth helpers)
    └── auth/[...nextauth]/route.ts
```

### 11.2 Component Library Structure

```
apps/web/components/
├── ui/                                 # Base design system components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Badge.tsx                       # GO/REVIEW/SKIP badges
│   ├── Card.tsx
│   ├── Modal.tsx
│   ├── Skeleton.tsx
│   ├── Tooltip.tsx
│   └── StreamText.tsx                  # Streams Claude API text token-by-token
├── layout/
│   ├── Sidebar.tsx
│   ├── Topbar.tsx
│   └── AppShell.tsx
├── dashboard/
│   ├── KpiCard.tsx                     # Single KPI metric card
│   ├── FunnelChart.tsx                 # Proposal→Interview→Offer→Win funnel
│   ├── RevenueChart.tsx                # Monthly revenue line chart
│   └── ActivityFeed.tsx               # Recent CRM events
├── profile/
│   ├── ProfileScoreRing.tsx           # Circular progress score (0–100)
│   ├── ProfileScoreBreakdown.tsx      # Section-by-section score bars
│   ├── KeywordGapTable.tsx            # Missing keywords vs. competitors
│   ├── OverviewEditor.tsx             # Rich text editor for overview
│   ├── SkillsEditor.tsx               # 15-slot skill tag manager
│   └── PortfolioGrid.tsx              # Portfolio items grid
├── jobs/
│   ├── JobTable.tsx                    # Sortable/filterable job list
│   ├── JobCard.tsx                     # Compact job card for list view
│   ├── VettingScoreBadge.tsx          # 0–100 score + GO/REVIEW/SKIP
│   ├── VettingBreakdown.tsx           # Expandable score breakdown
│   └── JobFilterBar.tsx               # Status, niche, date, decision filters
├── crm/
│   ├── KanbanBoard.tsx                # Full drag-and-drop CRM board
│   ├── KanbanColumn.tsx               # Single pipeline stage column
│   ├── DealCard.tsx                   # Deal card with client + job data
│   ├── DealTimeline.tsx               # Chronological event log
│   ├── FollowUpAlert.tsx              # Follow-up suggestion after 48h/5d/10d
│   └── StageSelector.tsx              # Stage change dropdown
├── proposals/
│   ├── ProposalEditor.tsx             # Main proposal writing editor
│   ├── ProposalQualityBar.tsx         # Live quality score as user types
│   ├── ForbiddenPhraseAlert.tsx       # Red inline warning when banned phrase detected
│   ├── GenerateButton.tsx             # Triggers RAG generation with streaming
│   └── VersionHistory.tsx             # A/B versions list
├── chat/
│   ├── ChatThread.tsx                 # Message list (inbound/outbound)
│   ├── IntentBadge.tsx                # negotiation/timeline/technical badge
│   ├── ChatReplyBox.tsx               # Reply composer with AI suggestion
│   └── ProposalContextPanel.tsx       # Shows bid + proposal for this deal
├── analytics/
│   ├── WeeklyKpiTable.tsx
│   ├── BidHeatmap.tsx                 # Day × time heat grid
│   ├── ConnectsRoiChart.tsx
│   └── WinRateByNiche.tsx
└── onboarding/
    ├── StepProfile.tsx
    ├── StepSettings.tsx
    └── StepExtension.tsx               # Extension install + token generation
```

### 11.3 Key Component: Kanban Board

```typescript
// apps/web/components/crm/KanbanBoard.tsx

const STAGES = [
  { id: 'submitted', label: 'Submitted',  color: 'blue'   },
  { id: 'viewed',    label: 'Viewed',     color: 'indigo' },
  { id: 'replied',   label: 'Replied',    color: 'purple' },
  { id: 'interview', label: 'Interview',  color: 'amber'  },
  { id: 'offer',     label: 'Offer',      color: 'orange' },
  { id: 'won',       label: 'Won',        color: 'green'  },
  { id: 'lost',      label: 'Lost',       color: 'red'    },
];
```

Use **@dnd-kit/sortable** for drag-and-drop. On card drop, call `PATCH /crm/deals/:id/stage` and optimistically update local state. The API writes the `deal_events` audit record.

### 11.4 State Management

Use **Zustand** for global client-side state (sidebar collapsed state, active filters, notification queue). Use **TanStack Query (React Query)** for all server data — it handles caching, refetching, and optimistic updates.

```typescript
// apps/web/lib/query-keys.ts

export const queryKeys = {
  dashboard:     ['dashboard'],
  jobs:          (filters: object) => ['jobs', filters],
  job:           (id: string)      => ['jobs', id],
  crmBoard:                         ['crm', 'board'],
  deal:          (id: string)      => ['crm', 'deals', id],
  analytics:                        ['analytics'],
  profile:                          ['profile'],
  profileScore:                     ['profile', 'score'],
  clients:                          ['clients'],
  weeklyKpis:    (weeks: number)   => ['analytics', 'kpis', weeks],
};
```

### 11.5 Real-Time Updates (SSE)

Use Server-Sent Events for:
- Streaming Claude proposal generation text (token by token)
- New job clipped from extension → CRM board updates without refresh

```typescript
// apps/web/hooks/useProposalStream.ts

export function useProposalStream(jobId: string) {
  const [text, setText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);

  const generate = async () => {
    setIsStreaming(true);
    setText('');
    const res = await fetch(`/api/v1/proposals/generate`, {
      method: 'POST',
      body: JSON.stringify({ jobId }),
      headers: { 'Content-Type': 'application/json' },
    });
    const reader = res.body!.getReader();
    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      setText(prev => prev + decoder.decode(value));
    }
    setIsStreaming(false);
  };

  return { text, isStreaming, generate };
}
```

---

## 12. Chrome Extension — Full Architecture

### 12.1 File Structure

```
apps/extension/
├── manifest.json
├── background/
│   └── service-worker.js              # Alarms, badge updates, auth token mgmt
├── content/
│   ├── scraper.js                     # upwork.com/jobs/* — job data scraper
│   ├── proposals-sync.js              # upwork.com/ab/proposals/* — bulk sync
│   ├── chat-assist.js                 # upwork.com/messages/* — chat sidebar
│   ├── contract-detector.js           # upwork.com/ab/contracts/* — award detection
│   ├── search-overlay.js              # upwork.com/nx/find-work/* — badge overlay
│   └── profile-audit.js              # upwork.com/freelancers/* — profile tips
├── popup/
│   ├── popup.html
│   ├── popup.css
│   └── popup.js
├── sidebar/                           # Chat Assist sidebar (injected into messages page)
│   ├── sidebar.html
│   ├── sidebar.css
│   └── sidebar.js
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

### 12.2 Manifest V3

```json
{
  "manifest_version": 3,
  "name": "UPXL — Upwork CRM Clipper",
  "version": "1.0.0",
  "description": "Job vetting, CRM sync, proposal context, and chat assist for Upwork",
  "permissions": ["storage", "activeTab", "scripting", "alarms", "notifications"],
  "host_permissions": ["https://www.upwork.com/*"],
  "action": {
    "default_popup": "popup/popup.html",
    "default_icon": { "16": "icons/icon16.png", "48": "icons/icon48.png" }
  },
  "background": { "service_worker": "background/service-worker.js" },
  "content_scripts": [
    {
      "matches": ["https://www.upwork.com/jobs/*"],
      "js": ["content/scraper.js"],
      "run_at": "document_idle"
    },
    {
      "matches": ["https://www.upwork.com/ab/proposals*", "https://www.upwork.com/nx/proposals*"],
      "js": ["content/proposals-sync.js"],
      "run_at": "document_idle"
    },
    {
      "matches": ["https://www.upwork.com/messages/*"],
      "js": ["content/chat-assist.js"],
      "run_at": "document_idle",
      "css": ["sidebar/sidebar.css"]
    },
    {
      "matches": ["https://www.upwork.com/ab/contracts/*"],
      "js": ["content/contract-detector.js"],
      "run_at": "document_idle"
    },
    {
      "matches": ["https://www.upwork.com/nx/find-work/*"],
      "js": ["content/search-overlay.js"],
      "run_at": "document_idle"
    },
    {
      "matches": ["https://www.upwork.com/freelancers/*"],
      "js": ["content/profile-audit.js"],
      "run_at": "document_idle"
    }
  ]
}
```

### 12.3 Service Worker — Alarms

```javascript
// background/service-worker.js

const API_BASE = 'https://api.upxl.pro/api/v1';

chrome.runtime.onInstalled.addListener(() => {
  // Proposals page sync: every 4 hours
  chrome.alarms.create('proposals-sync', { periodInMinutes: 240 });
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'proposals-sync') {
    const { extensionToken } = await chrome.storage.local.get('extensionToken');
    if (!extensionToken) return;

    // Open proposals page in a hidden tab, scrape, then close
    const tab = await chrome.tabs.create({
      url: 'https://www.upwork.com/ab/proposals',
      active: false,
    });

    // Wait for content script to scrape and post data
    // (proposals-sync.js sends a message back when done)
    setTimeout(() => chrome.tabs.remove(tab.id), 30000); // safety close after 30s
  }
});

// Badge: show vetting score on job pages
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status !== 'complete') return;
  if (tab.url?.includes('upwork.com/jobs/')) {
    chrome.action.setBadgeBackgroundColor({ color: '#00E5A0', tabId });
    chrome.action.setBadgeText({ text: '...', tabId });
  } else {
    chrome.action.setBadgeText({ text: '', tabId });
  }
});

// Receive vetting score from content script → update badge
chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg.action === 'updateBadge' && sender.tab?.id) {
    const { score, decision } = msg;
    const color = decision === 'GO' ? '#00E5A0' : decision === 'REVIEW' ? '#FFB800' : '#FF4455';
    chrome.action.setBadgeBackgroundColor({ color, tabId: sender.tab.id });
    chrome.action.setBadgeText({ text: String(score), tabId: sender.tab.id });
  }
});
```

### 12.4 Chat Assist Content Script

```javascript
// content/chat-assist.js
// Runs on: https://www.upwork.com/messages/*

(async () => {
  const { extensionToken } = await chrome.storage.local.get('extensionToken');
  if (!extensionToken) return;

  // Inject sidebar HTML into the page
  const sidebar = document.createElement('div');
  sidebar.id = 'upxl-chat-sidebar';
  sidebar.innerHTML = await fetchSidebarHTML();
  document.body.appendChild(sidebar);

  // Extract the job/contract ID from the URL
  // Upwork message URLs look like: /messages/rooms/{roomId}
  const roomId = location.pathname.split('/messages/rooms/')[1]?.split('/')[0];
  if (!roomId) return;

  // Load deal context from UPXL API
  const deal = await fetchDealByRoomId(roomId, extensionToken);
  if (deal) {
    renderDealContext(deal);
    observeNewMessages(deal, extensionToken);
  }

  async function fetchDealByRoomId(roomId, token) {
    const res = await fetch(
      `https://api.upxl.pro/api/v1/crm/deals/by-room/${roomId}`,
      { headers: { 'x-extension-token': token } }
    );
    if (!res.ok) return null;
    return res.json();
  }

  function renderDealContext(deal) {
    document.getElementById('upxl-job-title').textContent   = deal.job.title;
    document.getElementById('upxl-bid-amount').textContent  = `$${deal.proposals[0]?.bid_amount_usd ?? '—'}`;
    document.getElementById('upxl-vetting-score').textContent = `${deal.job.vetting_score}/100`;
    document.getElementById('upxl-proposal-body').textContent = deal.proposals[0]?.body ?? 'No proposal found';
  }

  function observeNewMessages(deal, token) {
    const messageContainer = document.querySelector('[data-testid="message-list"]')
      || document.querySelector('.messages-list');
    if (!messageContainer) return;

    const observer = new MutationObserver(async () => {
      const lastMessage = getLastInboundMessage();
      if (!lastMessage || lastMessage === observer._lastSeen) return;
      observer._lastSeen = lastMessage;

      // Classify intent
      const { intent } = await classifyIntent(lastMessage, token);
      document.getElementById('upxl-intent-badge').textContent = intent;

      // Generate reply suggestion
      const suggestion = await suggestReply({
        message: lastMessage,
        dealId: deal.id,
        token,
      });
      document.getElementById('upxl-reply-draft').textContent = suggestion;
    });

    observer.observe(messageContainer, { childList: true, subtree: true });
  }
})();
```

### 12.5 Proposals Sync Content Script

```javascript
// content/proposals-sync.js
// Runs on: https://www.upwork.com/ab/proposals*

(async () => {
  const { extensionToken } = await chrome.storage.local.get('extensionToken');
  if (!extensionToken) return;

  await waitForElement('[data-test="ProposalCard"]', 10000);

  const proposals = scrapeProposalCards();

  if (proposals.length === 0) {
    chrome.runtime.sendMessage({ action: 'syncComplete', count: 0 });
    return;
  }

  // POST to API
  await fetch('https://api.upxl.pro/api/v1/sync/proposals-page', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-extension-token': extensionToken,
    },
    body: JSON.stringify({ proposals }),
  });

  chrome.runtime.sendMessage({ action: 'syncComplete', count: proposals.length });

  function scrapeProposalCards() {
    const cards = document.querySelectorAll('[data-test="ProposalCard"]');
    return Array.from(cards).map(card => ({
      jobTitle:     card.querySelector('[data-test="ProposalTitle"]')?.textContent?.trim(),
      jobUrl:       card.querySelector('a[href*="/jobs/"]')?.href,
      myBidAmount:  parseFloat(
        card.querySelector('[data-test="ProposalBid"]')
          ?.textContent?.replace(/[^0-9.]/g, '') ?? '0'
      ),
      status:       card.querySelector('[data-test="ProposalStatus"]')?.textContent?.trim(),
      submittedDate: card.querySelector('time')?.getAttribute('datetime'),
    }));
  }
})();
```

### 12.6 Extension Storage Schema

```typescript
// Stored in chrome.storage.local

interface ExtensionStorage {
  extensionToken: string;              // Long-lived API token
  userId: string;
  userSettings: {
    hourlyRate: number;
    standardBid: number;
    boostedBid: number;
  };
  savedJobs: SavedJob[];              // Local queue before sync (fallback)
  lastSyncAt: number;                 // Unix timestamp of last proposals sync
  lastSyncCount: number;              // How many proposals were synced last time
}
```

---

## 13. Authentication & Authorization

### 13.1 Auth Flow

```
Web App:
1. User signs up/in → NextAuth issues JWT (15 min) + Refresh token (7 days)
2. All API calls include Authorization: Bearer <jwt>
3. NestJS JwtAuthGuard validates every request

Chrome Extension:
1. User visits UPXL Settings → clicks "Connect Extension"
2. POST /auth/extension-token → returns a UUID token (no expiry, revocable)
3. Token stored in chrome.storage.local
4. Extension sends X-Extension-Token header (NOT Authorization Bearer)
5. ExtensionAuthGuard validates token against DB + Redis cache
```

### 13.2 Plan Guards

```typescript
// apps/api/src/common/guards/workspace-plan.guard.ts

const PLAN_FEATURES = {
  free:      { proposalsPerMonth: 5,  crmDeals: 10,  teamSeats: 1, ragEnabled: false },
  solo_pro:  { proposalsPerMonth: -1, crmDeals: -1,  teamSeats: 1, ragEnabled: true  },
  agency:    { proposalsPerMonth: -1, crmDeals: -1,  teamSeats: 5, ragEnabled: true  },
  scale:     { proposalsPerMonth: -1, crmDeals: -1,  teamSeats: -1, ragEnabled: true  },
} as const;
```

Apply with the `@RequirePlan('solo_pro')` decorator on any controller method.

---

## 14. Background Jobs & Queues

### 14.1 Follow-Up Checker (Daily Cron)

Runs daily at 09:00 UTC. Finds all deals where:
- Stage is `submitted` or `replied`
- No follow-up sent
- Last activity was 48h ago (first nudge), 5 days ago, or 10 days ago

Creates a `follow_up_suggestion` notification and optionally sends an email.

```typescript
// apps/api/src/queues/processors/follow-up.processor.ts

@Processor(QUEUES.FOLLOW_UP_CHECK)
export class FollowUpProcessor {
  @Process()
  async handle() {
    const now = new Date();
    const thresholds = [
      { days: 2,  label: '48-hour nudge' },
      { days: 5,  label: '5-day follow-up' },
      { days: 10, label: '10-day final check' },
    ];

    for (const { days, label } of thresholds) {
      const cutoff = subDays(now, days);
      const deals = await this.prisma.deal.findMany({
        where: {
          stage: { in: ['submitted', 'replied'] },
          followUpCount: { lt: thresholds.indexOf({ days, label }) + 1 },
          updatedAt: { lte: cutoff },
        },
        include: { job: true, user: true },
      });
      // Create notification + optional email for each deal
    }
  }
}
```

### 14.2 Weekly KPI Calculator (Monday Cron)

Runs every Monday at 00:05 UTC. For each active user:
1. Counts proposals, views, replies, interviews, offers, contracts for the past week
2. Calculates rates
3. Upserts into `weekly_kpis`
4. Invalidates Redis cache key `kpis:weekly:{userId}`

### 14.3 Embedding Indexer

Triggered whenever a proposal is marked `outcome = 'won'`:

```typescript
// Enqueue from proposals.service.ts when outcome is updated to 'won'
await this.proposalQueue.add(QUEUES.EMBEDDING_INDEX, {
  proposalId: proposal.id,
  userId: proposal.userId,
});
```

The processor fetches the full proposal + job text, embeds it, upserts into Qdrant `proposal_embeddings`.

---

## 15. API Reference

### 15.1 Standard Response Envelope

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 145
  }
}
```

Error response:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "hire_rate must be between 0 and 1",
    "field": "hireRate"
  }
}
```

### 15.2 Vetting Score Endpoint

```
POST /api/v1/jobs/vetting-preview

Body:
{
  "paymentVerified": true,
  "hireRate": 0.65,
  "totalSpent": 15000,
  "proposalsCount": 8
}

Response:
{
  "success": true,
  "data": {
    "score": 78,
    "decision": "GO",
    "breakdown": {
      "paymentScore": 30,
      "hireRateScore": 19,
      "spentScore": 20,
      "competitionScore": 15
    },
    "flags": []
  }
}
```

### 15.3 Proposal Generation Endpoint (SSE)

```
POST /api/v1/proposals/generate
Content-Type: application/json
Accept: text/event-stream

Body:
{
  "jobId": "uuid"
}

Response (stream):
data: {"token": "Here"}
data: {"token": " is"}
data: {"token": " your"}
...
data: {"done": true, "proposalId": "uuid", "qualityScore": 84}
```

---

## 16. Environment Variables

### 16.1 Backend (`apps/api/.env`)

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/upxl"

# Redis
REDIS_URL="redis://localhost:6379"

# Qdrant
QDRANT_URL="http://localhost:6333"
QDRANT_API_KEY=""                        # Leave empty for local dev

# AI APIs
ANTHROPIC_API_KEY="sk-ant-..."           # Claude API
OPENAI_API_KEY="sk-..."                  # Embeddings only (text-embedding-3-small)

# Auth
JWT_SECRET="minimum-32-chars-random-string"
JWT_EXPIRY="15m"
REFRESH_TOKEN_SECRET="another-32-chars-random"
REFRESH_TOKEN_EXPIRY="7d"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
STRIPE_PRICE_SOLO_PRO="price_..."
STRIPE_PRICE_AGENCY="price_..."
STRIPE_PRICE_SCALE="price_..."

# Resend (email)
RESEND_API_KEY="re_..."
RESEND_FROM_EMAIL="noreply@upxl.pro"

# App
APP_URL="http://localhost:3000"
API_URL="http://localhost:3001"
NODE_ENV="development"
```

### 16.2 Frontend (`apps/web/.env.local`)

```bash
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="minimum-32-chars-random"
NEXT_PUBLIC_API_URL="http://localhost:3001/api/v1"
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
```

---

## 17. Local Development Setup

### 17.1 Prerequisites

- Node.js 20+
- pnpm 9+
- Docker + Docker Compose

### 17.2 Infrastructure (Docker Compose)

```yaml
# docker-compose.yml
version: '3.9'
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: upxl
      POSTGRES_USER: upxl
      POSTGRES_PASSWORD: upxl_dev
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  qdrant:
    image: qdrant/qdrant:v1.9.0
    ports:
      - "6333:6333"
    volumes:
      - qdrant_data:/qdrant/storage

volumes:
  postgres_data:
  qdrant_data:
```

### 17.3 Setup Commands

```bash
# 1. Clone and install
git clone https://github.com/your-org/upxl && cd upxl
pnpm install

# 2. Start infrastructure
docker-compose up -d

# 3. Set up environment files
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.local.example apps/web/.env.local
# Fill in your API keys

# 4. Run database migrations
pnpm --filter @upxl/database prisma migrate dev

# 5. Create Qdrant collections
pnpm --filter @upxl/api run qdrant:init

# 6. Seed development data (optional)
pnpm --filter @upxl/database prisma db seed

# 7. Start all services in parallel
pnpm dev
# Runs: Next.js on :3000, NestJS on :3001, Turborepo watches packages

# 8. Load the Chrome extension
# Open Chrome → chrome://extensions → Enable Developer Mode
# → Load Unpacked → select apps/extension/
```

### 17.4 Qdrant Collection Init Script

```typescript
// apps/api/src/scripts/qdrant-init.ts

const collections = [
  {
    name: 'proposal_embeddings',
    vectors: { size: 1536, distance: 'Cosine' },
  },
  {
    name: 'job_embeddings',
    vectors: { size: 1536, distance: 'Cosine' },
  },
  {
    name: 'profile_versions',
    vectors: { size: 1536, distance: 'Cosine' },
  },
];

for (const col of collections) {
  await qdrantClient.createCollection(col.name, { vectors: col.vectors });
  console.log(`Created collection: ${col.name}`);
}
```

---

## 18. Deployment Architecture

### 18.1 Production Stack

| Service | Platform | Notes |
|---|---|---|
| Next.js Frontend | Vercel | Automatic preview deployments per PR |
| NestJS API | Railway or Render | Dockerfile provided, auto-scale |
| PostgreSQL | Railway Postgres or Supabase | Enable connection pooling (PgBouncer) |
| Redis | Upstash (serverless) or Railway | Upstash recommended for Vercel edge compatibility |
| Qdrant | Qdrant Cloud | Use managed cluster for production |
| Chrome Extension | Chrome Web Store | Submit for review before launch |

### 18.2 NestJS Dockerfile

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @upxl/api build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/apps/api/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
EXPOSE 3001
CMD ["node", "dist/main.js"]
```

### 18.3 Database Connection Pooling

For production with NestJS, configure Prisma to use PgBouncer:

```
DATABASE_URL="postgresql://user:pass@host:6543/upxl?pgbouncer=true&connection_limit=1"
```

### 18.4 Production Checklist

- [ ] All environment variables set in production
- [ ] Stripe webhook endpoint registered and secret configured
- [ ] Qdrant collections initialized in production cluster
- [ ] Redis connection verified (Upstash URL)
- [ ] Database migrations applied: `prisma migrate deploy`
- [ ] CORS configured in NestJS to allow `https://upxl.pro` and extension origin
- [ ] Sentry DSNs set for both `apps/web` and `apps/api`
- [ ] BullMQ workers running (separate process or same NestJS process)
- [ ] Chrome extension submitted to Web Store with production API URL
- [ ] `NEXT_PUBLIC_API_URL` points to production API domain

---

## Appendix A: Upwork Success Benchmarks (For Analytics Comparisons)

The following values are used in the analytics module to show users how they compare to benchmarks. Source: 25 LinkedIn posts (Jan–June 2026) + official Upwork data.

```typescript
export const UPWORK_BENCHMARKS = {
  // Win rates
  avg_win_rate:                 0.08,   // 8% industry average
  avg_proposal_to_hire_ratio:   12,     // 12:1
  top_performer_reply_rate:     0.30,   // 7/14 proposals → 7 replies (Rejoice Lo Roy, June 2026)

  // Profile benchmarks (monthly targets for a well-optimized profile)
  profile_impressions_target:   300,
  profile_clicks_target:        15,
  profile_views_target:         100,
  invitations_target:           5,

  // Proposal quality
  work_sample_reply_lift:       0.35,   // +35% reply rate with targeted work sample
  timing_reply_lift_min:        5,      // +5 points for <60min submission
  timing_reply_lift_max:        10,     // +10 points for <60min submission

  // Weekly KPI targets
  proposals_per_week_min:       40,
  proposals_per_week_max:       60,
  reply_rate_target:            0.10,   // 10%
  interview_rate_target:        0.03,   // 3%
  offer_from_interview_target:  0.30,   // 30%

  // Skills growth (for AI Coach niche recommendations)
  ai_integration_growth_yoy:    1.78,   // +178%
  ai_video_growth_yoy:          3.29,   // +329%
  ai_annotation_growth_yoy:     1.54,   // +154%
  ai_chatbot_growth_yoy:        0.71,   // +71%
  ai_integration_rate_low:      120,    // $120/hr median (AI Integration)
  ai_integration_rate_high:     200,    // $200/hr median (AI Integration)
} as const;
```

---

## Appendix B: Proposal Quality Forbidden Phrases List

```typescript
export const FORBIDDEN_PROPOSAL_OPENERS = [
  'i am a skilled',
  'i am an experienced',
  'i am a passionate',
  'i am a dedicated',
  'i have x years',
  'with x years of experience',
  'hello! my name is',
  'hi, my name is',
  'hi there',
  'dear client',
  'dear hiring manager',
  'i am confident i can',
  'i am confident that i',
  'i have read your job description carefully',
  'i have carefully read',
  'i am writing to express',
  'i am an expert in',
  'are you looking for',
  'looking forward to hearing from you',
  'please check my portfolio',
  'please review my profile',
  'i can help you with this',
  'i would love to work on',
  'this project is right up my alley',
] as const;
```

---

*Document version: 1.0 — June 2026*  
*Maintainer: UPXL Engineering Team*  
*Review cycle: Update whenever a platform change affects algorithm weights, pricing, or scoring logic*
