# Deployment Guide

## GitHub

The repository should point to:

```bash
https://github.com/Renoo-AI/codexplan1000.git
```

Verify:

```bash
git remote -v
```

Push:

```bash
git push -u origin main
```

If the branch is named `master`, either push `master` or rename:

```bash
git branch -M main
git push -u origin main
```

## Vercel Import

Use Vercel as the primary deployment path:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## CLI Deploy

If Vercel CLI is already authenticated:

```bash
npx vercel --prod
```

If login is required, use the Vercel web dashboard instead of entering credentials through automation.

## Demo URL Usage

When a salon says "send demo":

1. Send the Vercel URL.
2. Tell them to view it on mobile.
3. Ask which services they want to prioritize.
4. Move to paid starter if they want customization.

Suggested reply:

"Avec plaisir. Regardez surtout la version mobile: l'objectif est que la cliente comprenne les services et puisse demander un rendez-vous WhatsApp sans chercher. Apres, je peux l'adapter a votre vraie image, vos soins et vos prix."
