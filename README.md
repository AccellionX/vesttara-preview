# Vesttara Preview — Sponsor Distribution Platform

Clickable preview of Vestted’s private-markets sponsor distribution platform. Synthetic data only. No backend, database, environment variables, or API keys.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS + shadcn-style UI primitives
- Recharts, lucide-react, driver.js
- Vitest for policy gate unit tests

Versions are pinned in `package.json`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm test` | Run Vitest gate unit tests |
| `npm run lint` | ESLint |

## Deploy to Vercel

1. Push this repository to GitHub (or import the folder in the Vercel dashboard).
2. Create a new Vercel project from the repo.
3. Leave environment variables empty — none are required.
4. Deploy. The default Next.js build settings work with zero configuration.

## Demo roles

Use **View as** in the header (state is shared across roles):

- **Allocator · Meridian Ridge** — marketplace, requests, gated data room
- **Sponsor · Northbridge** — KPIs, funnel, introductions, onboarding
- **Reviewer · Vestted Compliance** — access queue, Intelligence, audit trail

**Reset demo** restores the seed dataset. **Guided demo** walks an eight-step journey.

See [DEMO_SCRIPT.md](./DEMO_SCRIPT.md) for a four-minute walkthrough.

## Ownership

Preview prepared by AccellionX for Vestted Wealth Advisors. This repository can be transferred to Vestted’s GitHub organisation at any time.
