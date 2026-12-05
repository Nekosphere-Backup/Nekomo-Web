> **Mirror backup of [Nekomo-App/Nekomo-Web](https://github.com/Nekomo-App/Nekomo-Web)** — mirrored copy for archival; development happens on the original repo.

---

# Nekomo Web (retired)

This website previously hosted a full anime discovery/streaming demo. That
service has been **shut down** — Nekomo now lives in the Nekomo app instead.

This repo now serves a single static landing page, styled with the official nekomoapp.netlify.app
sakura theme — near-black background, crimson accent, gradient buttons, that sends visitors on to the real app rather than
silently redirecting them:

- A countdown automatically navigates to the Nekomo app after a few seconds.
- Buttons let visitors go immediately, or pick a related link (Android
  sources, Discord, GitHub org) instead of waiting.

**Community:** [Discord](https://discord.com/invite/E4Ezmgg7Ka) ·
[GitHub org](https://github.com/Nekomo-App) ·
[Nekomo app](https://github.com/Nekomo-App/Nekomo) ·
[Android sources](https://github.com/Nekomo-App/neko-source)

Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Quick start

```bash
npm install
npm run dev
```

Then open http://localhost:3000

Requires Node.js 18.18+ (or 20+). npm is the only required package manager.

```bash
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # tsc --noEmit
```

## Deploying

Nekomo Web is a standard Next.js app — it deploys to Vercel or Netlify with
no code changes.

**Vercel**

1. Push the repo to GitHub/GitLab and import it at https://vercel.com/new.
2. Deploy — no environment variables are required.

**Netlify**

1. `netlify.toml` is included — it builds with `npm run build` and applies
   `@netlify/plugin-nextjs`.
2. Import the repo at https://app.netlify.com/start, or
   `netlify deploy --build --prod`.

## Architecture

```
src/
  app/
    layout.tsx    root layout — fonts, theme, security headers
    page.tsx      the landing page (countdown + links to the Nekomo app)
    not-found.tsx 404 page
    error.tsx     error boundary
    robots.ts     robots.txt
    globals.css   Nekomo's dark/pink theme tokens
  components/
    Logo.tsx      the Nekomo mark
```

To change where the countdown/buttons point, edit `APP_URL` and `LINKS` in
`src/app/page.tsx`.

## Notes

- This is an original demo project — it shares no code, branding, or assets
  with any existing anime site.
- `SITE_URL` (optional) sets the canonical URL used in page metadata.

---

*This project is developed and maintained by [Nekosphere](https://github.com/Nekomo-App) — founded, developed, and led by [N3K0](https://github.com/MarshMeadow).*