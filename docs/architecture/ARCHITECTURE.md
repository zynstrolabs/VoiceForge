# VoiceForge — System Architecture

## Overview

VoiceForge is a monorepo containing a Next.js web application, Soroban smart contracts, and shared packages. It is designed to be globally accessible, including for users with limited internet access via WhatsApp and USSD integrations.

---

## Monorepo Structure

```
voiceforge/
├── apps/
│   └── web/                    # Next.js 14 (App Router)
│       ├── src/app/            # Pages and API routes
│       ├── src/components/     # React components
│       ├── src/lib/            # Server-side logic
│       └── src/hooks/          # Client hooks
├── packages/
│   ├── database/               # Prisma schema + seeds
│   ├── shared-types/           # TypeScript types
│   └── ui-components/          # Design system components
├── contracts/
│   └── src/
│       ├── reputation.rs       # Creator reputation + badges
│       └── escrow.rs           # Support fund escrow (planned)
└── docs/
```

---

## Data Flow

### 1. Web Submission
```
User → /submit (web form)
  → Upload media to Cloudinary
  → POST /api/submissions (create DB record)
  → POST /api/ai/analyze (Claude analysis)
  → Store AIAnalysis in DB
  → POST /api/ai/match (find supporters)
  → Display results
```

### 2. WhatsApp Submission (Offline)
```
User sends WhatsApp message/audio
  → POST /api/webhooks/whatsapp
  → Find/create User by phone
  → Download media via WhatsApp API
  → Upload to Cloudinary
  → Whisper transcription (audio)
  → Create Submission record
  → Trigger AI analysis
  → Reply to user with profile link
```

### 3. Reputation Flow
```
Backend verifies achievement
  → POST /api/reputation/record
  → Call Soroban contract record_action()
  → Store ReputationRecord in DB with tx hash
  → Award badge if threshold met
  → Send notification to user
```

---

## AI Layer (Claude)

| Endpoint | Purpose | Model |
|---|---|---|
| `/api/ai/analyze` | Skill coaching and scoring | claude-sonnet-4-6 |
| `/api/ai/match` | Match creators to supporters | claude-sonnet-4-6 |
| `/api/ai/transcribe` | Audio → text | Whisper (OpenAI) |
| `/api/ai/translate` | Content translation | claude-sonnet-4-6 |

### Scoring Dimensions
- **Clarity** — How well ideas are communicated
- **Impact** — Potential real-world effect
- **Originality** — Uniqueness of approach
- **Skill** — Technical/creative proficiency
- **Overall** — Weighted composite

---

## Blockchain Layer (Stellar/Soroban)

The blockchain layer is **additive, not required**. Users who don't have a Stellar wallet still use VoiceForge fully — reputation is mirrored in PostgreSQL.

### Contracts

| Contract | Purpose |
|---|---|
| `reputation.rs` | On-chain reputation points and badges |
| `escrow.rs` (planned) | Support fund escrow between supporter and creator |

### Reputation Actions

| Action Symbol | Points | Badge Awarded |
|---|---|---|
| `SUBMIT` | 50 | FIRST_SUBMISSION |
| `FEATURED` | 100 | FEATURED_CREATOR |
| `FUNDED` | 200 | FUNDED_IDEA |
| `PR_MERGED` | 75 | DEV_CONTRIBUTOR |
| `MATCH_COMPLETE` | 100 | COMMUNITY_BUILDER |

---

## Database (PostgreSQL + Prisma)

See `packages/database/prisma/schema.prisma` for full schema.

Key models:
- `User` — Core identity (web, WhatsApp, USSD)
- `CreatorProfile / SupporterProfile / DeveloperProfile` — Role-specific data
- `Submission` — All content submissions
- `AIAnalysis` — Claude feedback per submission
- `Match` — Creator ↔ Supporter connections
- `ReputationRecord` — Every action that earns points
- `UserBadge` — Earned badges (DB + Stellar)

---

## Environment Variables

See `apps/web/.env.example` for the full list of required keys.

---

## Deployment

| Service | Platform |
|---|---|
| Web app | Vercel |
| Database | Railway / Supabase / Neon |
| Redis | Upstash |
| Media | Cloudinary |
| Contracts | Stellar Testnet → Mainnet |
