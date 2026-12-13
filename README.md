# Justin Cho — Portfolio

Personal portfolio and resume site for **Justin Cho / 조준형**, positioned as a **Full-stack Engineer · Applied AI**.

Live: [justincho.dev](https://justincho.dev/)

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS 4
- Biome

## Content source of truth

All public copy, metrics, projects, experience, awards, and resume text live under `content/`:

- `content/shared.ts` — identity, URLs, verified metrics
- `content/projects.ts` — case studies
- `content/copy.ts` — UI/experience/awards/skills/resume summary
- `content/index.ts` — accessors
- `docs/evidence-ledger.md` — claim verification ledger
- `docs/portfolio-audit.md` — pre-change audit

Website pages and PDF resumes both consume this content. Do **not** edit PDF binaries by hand.

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/en` or `/ko`).

## Scripts

| Script | Purpose |
|---|---|
| `npm run lint` | Biome check |
| `npm run types` | `tsc --noEmit` |
| `npm run build` | Production build |
| `npm run test:content` | Content parity / claim guards |
| `npm run resume:generate` | Rebuild `public/resume*.html` + PDFs via Playwright |
| `npm run resume:verify` | Assert 1-page A4 PDFs + required strings |
| `npm run test:e2e` | Smoke E2E (requires `npm run start` or `PLAYWRIGHT_BASE_URL`) |
| `npm test` | Content tests + resume verify |

### Resume generation

```bash
npx playwright install chromium   # once
npm run resume:generate
npm run resume:verify
```

Outputs:

- `public/justin-cho-resume.pdf` (1-page EN)
- `public/justin-cho-resume-ko.pdf` (1-page KO)
- `public/justin-cho-resume-ko-2p.pdf` (2-page detailed KO)
- `public/resume.html` / `public/resume-ko.html` / `public/resume-ko-2p.html` (print sources)

## Locales

- `/en`, `/ko`
- `/en/projects/[slug]`, `/ko/projects/[slug]`
- `html lang` matches locale
- Alternates / hreflang via Next metadata
- `sitemap.xml` and `robots.txt` generated from App Router

## Environment

Copy `.env.example`:

```bash
NEXT_PUBLIC_SITE_URL=https://justincho.dev
```
