# VoiceForge — GitHub Issues for Contributors

This file documents the planned GitHub issues to open on the repo.
Create each one in order. Use the labels listed.

---

## 🟢 Good First Issues

### Issue #1 — Set up Tailwind and global CSS design tokens
**Labels:** `good first issue` `frontend`
Set up Tailwind config with VoiceForge brand colors, font scale, and spacing tokens. Define CSS variables in globals.css. Reference: docs/design-tokens.md (to be created).

---

### Issue #2 — Create reusable SubmissionCard component
**Labels:** `good first issue` `frontend`
Build a card component that displays a creator's submission: avatar, title, type badge, sector tags, AI score bar, and view/like counts. Use Tailwind + shadcn.

---

### Issue #3 — Build the /explore page skeleton
**Labels:** `good first issue` `frontend`
Create the Explore page at `/explore`. It should render a grid of SubmissionCards with filter controls (sector, type, country). No real data yet — use mock data from `/lib/mock-data.ts`.

---

### Issue #4 — Add database seed data
**Labels:** `good first issue` `backend`
Write a `seed.ts` file in `packages/database/` that creates 5 sample creators, 3 supporters, 10 submissions across different types and sectors. Should run via `npm run db:seed`.

---

### Issue #5 — Write TypeDoc comments for shared-types
**Labels:** `good first issue` `docs`
Add JSDoc/TypeDoc comments to all exported types in `packages/shared-types/index.ts`. Helps contributors understand the data model without reading the schema.

---

## 🔵 Frontend

### Issue #6 — Creator profile page `/profile/[username]`
**Labels:** `frontend` `help wanted`
Build the public creator profile page. Show: avatar, bio, country, skill badges, AI summary, and a list of their published submissions. Should be server-side rendered for SEO.

---

### Issue #7 — Submission form with media upload `/submit`
**Labels:** `frontend` `help wanted`
Build the multi-step submission form. Steps: (1) choose type, (2) fill title/description/sector tags, (3) upload media (audio/video/text), (4) preview and submit. Use react-dropzone for uploads.

---

### Issue #8 — AI Coach results panel
**Labels:** `frontend` `ai`
After a submission is analyzed, display the AI feedback in a beautiful panel: scores as radial bars, strengths as green chips, improvements as amber chips, and resource links as cards.

---

### Issue #9 — Supporter dashboard `/dashboard/supporter`
**Labels:** `frontend`
Build the supporter dashboard. Show: incoming match requests, active connections, creators they've supported. Filtered by sector and support type.

---

### Issue #10 — Developer portfolio section
**Labels:** `frontend` `backend`
Add a "Developer" profile type. Display GitHub stats (via GitHub API), tech stack chips, open source contributions on VoiceForge itself, and an "Open to collaborate" toggle.

---

## 🟡 Backend & API

### Issue #11 — Submissions CRUD API
**Labels:** `backend`
Implement REST endpoints:
- `POST /api/submissions` — create a new submission
- `GET /api/submissions` — list with pagination and filters
- `GET /api/submissions/[id]` — get one submission
- `PATCH /api/submissions/[id]` — update status (admin only)

---

### Issue #12 — Media upload endpoint (Cloudinary)
**Labels:** `backend`
Build `POST /api/upload` that accepts audio, video, or image files, uploads to Cloudinary, and returns the secure URL and metadata. Enforce 100MB max size and allowed MIME types.

---

### Issue #13 — Whisper transcription pipeline
**Labels:** `backend` `ai`
After an audio/video upload, trigger automatic transcription using OpenAI Whisper. Store transcript on the Submission record. Run this as a background job (can use a simple queue or cron initially).

---

### Issue #14 — WhatsApp gateway: text submission parsing
**Labels:** `backend` `help wanted`
Implement the `handleTextSubmission` function in `/api/webhooks/whatsapp/route.ts`. Parse the creator's message, find or create a User by phone, create a pending Submission, and reply with confirmation + profile link.

---

### Issue #15 — Reputation recording API
**Labels:** `backend` `blockchain`
Build `POST /api/reputation/record` that:
1. Records a reputation action in PostgreSQL
2. Calls the Soroban reputation contract
3. Stores the Stellar tx hash on the record
4. Awards badges if thresholds are met

---

## 🟣 AI Layer

### Issue #16 — Multi-language translation pipeline
**Labels:** `ai` `backend`
After a submission is created, auto-translate the title and description into French, Arabic, Hausa, Swahili, and Yoruba using Claude. Store translations in the `translations` JSON field on Submission.

---

### Issue #17 — Skill recommendation engine
**Labels:** `ai`
Build a Claude prompt that takes a creator's submissions and activity history, then recommends 3 specific skills they should develop next with free learning resources for each.

---

### Issue #18 — AI moderation for new submissions
**Labels:** `ai` `backend`
Before publishing a submission, run a Claude moderation check to detect: harmful content, spam, or irrelevant material. Return a confidence score and auto-flag if below threshold.

---

## ⛓️ Blockchain

### Issue #19 — Deploy reputation contract to Stellar testnet
**Labels:** `blockchain`
Write the `deploy.sh` script and instructions to compile and deploy `contracts/src/reputation.rs` to Stellar testnet. Document the deployed contract ID in `.env.example`.

---

### Issue #20 — Freighter wallet integration
**Labels:** `blockchain` `frontend`
Add a "Connect Wallet" button using Freighter SDK. When connected, link the Stellar address to the user's account. Display their on-chain reputation points and badges from the contract.

---

## 📝 Docs

### Issue #21 — API reference documentation
**Labels:** `docs`
Document all API endpoints in `docs/api/`. Use OpenAPI format or a simple markdown table with: method, path, auth required, request body, response example.

---

### Issue #22 — Deployment guide (Vercel + Railway)
**Labels:** `docs`
Write a step-by-step guide for deploying VoiceForge to Vercel (web) + Railway (database). Include environment variable setup and Prisma migration steps.

---

### Issue #23 — Localization guide for translators
**Labels:** `docs` `good first issue`
Document how to add a new language to VoiceForge: where translation strings live, how the Claude translation pipeline works, and how to test a new locale.

---
