# VoiceForge 🎙️

> **Every voice deserves to be heard. Every idea deserves a chance.**

VoiceForge is an open-source platform that empowers underrepresented people — children, farmers, developers, creatives, and innovators — to share their ideas, podcasts, monologues, and skills with the world, then connects them to NGOs, mentors, and supporters who can help them grow.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-7289DA)](https://discord.gg/voiceforge)
[![Twitter](https://img.shields.io/badge/Twitter-@VoiceForgeHQ-1DA1F2)](https://twitter.com/VoiceForgeHQ)

---

## 🌍 What Is VoiceForge?

A 12-year-old in Maiduguri records a podcast about solving flooding in her street. A farmer in rural Ghana explains a smarter irrigation technique. A developer in Lagos builds a tool no one funded but everyone needs. A teenager with autism writes a monologue about inclusion.

They all have one thing in common: **no platform was built for them.**

VoiceForge changes that.

### Core Features

| Feature | Description |
|---|---|
| 🎤 **Creator Profiles** | Share podcasts, videos, writings, code, or voice notes |
| 🤖 **AI Skill Coach** | Claude-powered analysis gives concrete growth feedback |
| 🔗 **Smart Matching** | Connect creators with NGOs, mentors, and funders |
| 📡 **Offline-First** | Submit via WhatsApp, USSD, or phone call |
| ⭐ **Reputation Layer** | Stellar blockchain records verified achievements |
| 🌐 **Multilingual** | Auto-translate content into 50+ languages |
| 👩‍💻 **Developer Skills** | Coders share repos, get reviewed, find collaborators |
| 🏫 **Open Source** | Built by the community, for the community |

---

## 🏗️ Architecture Overview

```
voiceforge/
├── apps/
│   ├── web/                    # Next.js 14 frontend
│   └── mobile/                 # React Native (future)
├── packages/
│   ├── database/               # Prisma schema + migrations
│   ├── shared-types/           # TypeScript types shared across apps
│   └── ui-components/          # Shared React component library
├── contracts/                  # Stellar/Soroban smart contracts
├── docs/                       # Architecture, API, contributing guides
└── scripts/                    # Dev + deployment utilities
```

### Tech Stack

**Frontend**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Zustand for state management

**Backend**
- Next.js API Routes + Server Actions
- PostgreSQL via Prisma ORM
- Redis for caching and queues
- Cloudinary for media storage
- WhatsApp Business API (offline submissions)

**AI Layer**
- Claude API (skill analysis, content scoring, mentor matching)
- Whisper API (audio transcription)
- Multi-language translation pipeline

**Blockchain**
- Stellar network for micropayments and funding
- Soroban smart contracts for reputation + escrow
- Freighter wallet integration

**Infrastructure**
- Docker + Docker Compose (local dev)
- GitHub Actions CI/CD
- Vercel (web deployment)

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20
- PostgreSQL 15+
- Docker (optional but recommended)

### Local Setup

```bash
# Clone the repo
git clone https://github.com/voiceforge/voiceforge.git
cd voiceforge

# Install dependencies
npm install

# Set up environment variables
cp apps/web/.env.example apps/web/.env.local
# Fill in your API keys (see docs/setup.md)

# Run database migrations
npm run db:migrate

# Seed with sample data
npm run db:seed

# Start all services
npm run dev
```

Visit `http://localhost:3000`

---

## 🤝 Contributing

VoiceForge is built by contributors from around the world. Whether you're a developer, designer, content creator, translator, or tester — **there's a place for you here.**

Read our [Contributing Guide](CONTRIBUTING.md) to get started.

We use GitHub Issues labeled by skill and difficulty:
- `good first issue` — perfect for new contributors
- `frontend` `backend` `ai` `blockchain` `design` `docs`
- `help wanted` — needs a champion

---

## 🗺️ Roadmap

### Phase 1 — Foundation (Months 1–3)
- [ ] Creator profile system
- [ ] Audio/video/text submission
- [ ] AI skill coach (Claude integration)
- [ ] Basic supporter matching
- [ ] WhatsApp submission gateway

### Phase 2 — Growth (Months 4–6)
- [ ] Stellar reputation contracts
- [ ] NGO/funder dashboard
- [ ] Multilingual support (10 languages)
- [ ] Developer portfolio section
- [ ] Mobile PWA

### Phase 3 — Scale (Months 7–12)
- [ ] USSD offline access
- [ ] Grants & funding marketplace
- [ ] Cohort/mentorship programs
- [ ] API for third-party integrations
- [ ] React Native mobile app

---

## 📄 License

MIT — free to use, modify, and distribute. See [LICENSE](LICENSE).

---

## 🙏 Acknowledgements

Built with love by contributors who believe that talent is equally distributed but opportunity is not.

> *"The world's next great idea might come from someone who has never had a microphone."*

**Star this repo ⭐ to support the mission.**
