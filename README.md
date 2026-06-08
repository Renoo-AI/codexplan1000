# 1000 Dollar Client System

Reusable beauty-salon sales machine for Tunisian businesses.

It includes:
- Premium fictional beauty salon demo.
- Productized offer page.
- CRM lead tracker backed by `data/leads.json`.
- CSV export.
- Personalized Instagram DM generator.
- Reply handling and closing scripts.
- Deployment-ready Vite + React + TypeScript + Tailwind CSS build.

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- Local JSON CRM
- Vercel deployment target

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Export Leads CSV

The source of truth is:

```bash
data/leads.json
```

Export:

```bash
npm run export:leads
```

This writes:

```bash
data/leads.csv
```

## Reuse For A New Beauty Client

1. Research the salon manually.
2. Add the lead to `data/leads.json`.
3. Score it from 1-100 using the schema in `data/lead-schema.md`.
4. Generate a personalized DM from the app.
5. Send only after manual approval.
6. If they ask for the demo, customize the fictional salon copy in `src/content.ts`.
7. Replace `src/assets/salon-hero.png` with client-relevant visuals if approved.
8. Deploy to Vercel and send the live URL.

## Sales Positioning

Do not sell "a website" first.

Sell:

> A premium mobile booking system that turns Instagram visitors into clearer WhatsApp appointment requests.

Starter: DT 400-600.

Premium: DT 1,500-2,500.

## GitHub

Remote:

```bash
https://github.com/Renoo-AI/codexplan1000.git
```

## Vercel

Recommended:

1. Push this repo to GitHub.
2. Import the repository into Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.

If Vercel CLI is authenticated locally:

```bash
npx vercel --prod
```

## Safety Rules

- Do not mass spam.
- Do not send identical DMs.
- Do not DM without manual approval.
- Do not scrape aggressively.
- Do not enter passwords or bypass platform rules.
- Do not fake results or testimonials.

## Key Files

- `docs/market-strategy.md`
- `docs/outreach-playbook.md`
- `docs/7-day-plan.md`
- `data/leads.json`
- `data/lead-schema.md`
- `src/content.ts`
- `src/App.tsx`
