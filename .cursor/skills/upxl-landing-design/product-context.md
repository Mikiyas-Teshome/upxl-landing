# UPXL Product Context (Landing Copy Source)

Condensed from product docs. Use for accurate marketing copy in `lib/fable/content.ts`.

## One-Liner

UPXL is the complete operating system for Upwork freelancers — AI profile optimization, client vetting, RAG proposals in your voice, CRM pipeline, chat assist, and analytics via Chrome extension.

## Problems UPXL Solves

| Pain | Solution |
|------|----------|
| Forget bid/proposal when client replies | Chat Assist with full context |
| Mobile apply → CRM gap | Proposals page auto-sync |
| Generic AI proposals | RAG trained on your winning proposals |
| Wasted connects on bad clients | GO/REVIEW/SKIP vetting before apply |
| Fragmented tools | Profile → proposal → CRM → analytics in one platform |

## Verified Stats (use exactly — in `STATS`)

| Stat | Value |
|------|-------|
| Avg win rate | 8% |
| Proposals per contract | 12:1 |
| Connect cost per proposal | $2.25 |
| Work sample reply lift | +35% |
| Clients prefer niche experts | 68% |

## 6 Landing Features (current grid)

Smart Job Feed · Client Vetting Score · AI Proposal Writer · CRM Pipeline · Chat Assist · Analytics Dashboard

(Full 9-module list in legacy docs; landing shows 6 in `FEATURES`.)

## Vetting Algorithm (demo/mockup content)

```
Score = payment(30) + hireRate(30) + spent(20) + competition(20)
SKIP if: payment unverified OR hire rate < 40%
GO if: score >= 70
```

## Waitlist / CTA Copy

- **Offer:** "6 months free for the first 500 waitlist members" (`WAITLIST.offer`)
- **Suffix:** "No spam, ever" (`WAITLIST.noteSuffix`)
- **Do NOT** show public signup count on landing
- First-500 progress is **internal only** on `/internal` dashboard

## Copy Voice

- Headlines: outcome-first, confident ("Stop guessing. Start winning.")
- Body: explain the system, not the tech stack
- CTAs: "Get early access" / "Join waitlist"
- Anti-pattern: generic "AI-powered" without specificity; invented metrics

## Competitive Context (optional)

vs GigRadar — UPXL targets serious solo freelancers. Presentation deck has pricing detail; landing does not need pricing section.

## Words to Avoid

- "I am a skilled/experienced..."
- "Revolutionary" / "game-changing" without data
- Invented win rates or member counts
