# Contributing to VoiceForge

Thank you for wanting to contribute! VoiceForge is built by and for people who believe every voice deserves amplification. This guide will help you get started quickly.

---

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Ways to Contribute](#ways-to-contribute)
- [Development Setup](#development-setup)
- [Branch & PR Workflow](#branch--pr-workflow)
- [Issue Labels](#issue-labels)
- [Commit Convention](#commit-convention)
- [Architecture Decisions](#architecture-decisions)

---

## Code of Conduct

We are committed to a welcoming, harassment-free environment. By contributing you agree to treat all people with dignity, regardless of background, identity, or experience level. See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

---

## Ways to Contribute

You don't need to write code to contribute:

| Contribution Type | How |
|---|---|
| 🐛 Bug reports | Open an issue with the `bug` label |
| ✨ Feature ideas | Open an issue with the `enhancement` label |
| 💻 Code | Pick an issue, fork, and open a PR |
| 🎨 Design | Figma mockups welcome — share in issues |
| 🌐 Translation | Help us reach more languages |
| 📝 Documentation | Fix typos, improve guides, add examples |
| 🧪 Testing | Write tests, report edge cases |

---

## Development Setup

```bash
# 1. Fork and clone
git clone https://github.com/YOUR_USERNAME/voiceforge.git
cd voiceforge

# 2. Create a feature branch
git checkout -b feat/your-feature-name

# 3. Install deps
npm install

# 4. Set up env
cp apps/web/.env.example apps/web/.env.local

# 5. Run dev server
npm run dev
```

### Required API Keys for Full Local Dev

| Key | Where to Get | Required? |
|---|---|---|
| `ANTHROPIC_API_KEY` | console.anthropic.com | Yes (AI features) |
| `DATABASE_URL` | Local PostgreSQL | Yes |
| `CLOUDINARY_URL` | cloudinary.com | No (media upload) |
| `WHATSAPP_TOKEN` | Meta for Developers | No (offline gateway) |
| `STELLAR_SECRET_KEY` | Freighter wallet | No (blockchain layer) |

---

## Branch & PR Workflow

1. **Fork** the repo
2. Create a branch: `feat/`, `fix/`, `docs/`, `refactor/`, `test/`
3. Make your changes with tests where applicable
4. Open a PR against `main`
5. Fill in the PR template — describe what, why, and how to test
6. Request review from a maintainer

**PRs that include tests, screenshots (for UI), and a clear description get reviewed faster.**

---

## Issue Labels

| Label | Meaning |
|---|---|
| `good first issue` | No deep context needed — great starting point |
| `help wanted` | Maintainer needs a contributor to own this |
| `frontend` | Next.js / React / UI work |
| `backend` | API routes, database, server logic |
| `ai` | Claude API, transcription, matching logic |
| `blockchain` | Stellar / Soroban contracts |
| `design` | UX, Figma, accessibility |
| `docs` | Documentation improvements |
| `bug` | Something is broken |
| `enhancement` | New feature or improvement |

---

## Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add AI skill scoring endpoint
fix: resolve audio upload timeout on slow connections
docs: update API key setup instructions
test: add unit tests for matching algorithm
refactor: extract creator card into shared component
```

---

## Architecture Decisions

Major decisions are documented in `docs/architecture/`. Before making significant structural changes, open a discussion issue first so we can align as a team.

---

**Questions?** Open a GitHub Discussion or join our Discord. We're a friendly community and no question is too basic.
