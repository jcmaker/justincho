# Portfolio Audit — justincho.dev

Date: 2026-08-06  
Branch target: `feat/reposition-ai-product-engineer`  
Live site: https://justincho.dev/

## Current information architecture

| Area | Current state |
|---|---|
| Home | Single client page (`app/page.tsx`) with sticky left sidebar + scrolling right rail |
| Sections | Projects → Experience → Awards → Skills |
| Projects | 5 cards: Quest-On, GTEC Board, 3D Printer, Persona Engine, ESP8266 |
| Project detail | Short Problem / Key Decision / Users / Role / Result |
| i18n | Client-only LanguageProvider + localStorage; HTML `lang` starts as `en` |
| Resume | Manual `public/resume.html` + `resume-ko.html` → PDF binaries |
| Content sources | `lib/data.ts`, `lib/locales/*.json`, resume HTML, PDF (drift-prone) |

## Current positioning

- Live hero: **“Software Engineer based in Seoul, South Korea”**
- Live experience title: **“Co-Founder, CTO & Lead Engineer”**
- Working-tree draft: softened to “Developer” but still not AI Product Engineer
- Resume PDF: **“Software Engineer · Student Founder”**
- Messaging emphasizes shipping/friction, not Problem → Scope → Build → Deploy → Measure

## Strengths that already land

- Real live deployments (Quest-On, GTEC Board, 3D printer)
- Measurable grading outcome (~80%, 10h → 2h) is memorable
- Campus operations system (~400 students/semester) is strong FDE signal
- Dark minimal layout is calm and scannable on desktop
- Bilingual intent exists (EN/KO toggle)

## Vague or overstated copy

| Issue | Where | Risk |
|---|---|---|
| CTO & Lead Engineer stacking | Live site Experience | Student-founder title inflation |
| “securing 2 confirmed academic pilot clients” | Live Experience bullet | Implies Justin did BD/sales |
| “4-stage LLM orchestration … LangChain” | Live Experience | Not supported by quest-on-mvp deps (OpenAI API; no LangChain) |
| “zero-downtime” / “무중단” | Site + resume | No ops evidence |
| “Campus-wide” | Project outcome label | Overstates scope vs department tool |
| “Linear-style” as primary framing | GTEC Board | Clone framing vs product ops framing |
| Resume “Download” icon while opening PDF in new tab | Home CTA | Mislabels View vs Download |
| Generic metadata | layout.tsx | `Justin Cho` / `Justin Cho's Portfolio` |

## Duplicate / drifting content

- Metrics and titles duplicated across `lib/data.ts`, locale JSON, resume HTML, PDFs
- Awards differ: resume includes 2026 Grand Prize; live site (before) omitted it and Jocoding/Cofathon
- Quest-On duplicated in Experience and Selected Projects on resume
- Working tree already diverged from deployed main

## Unverified outcomes (excluded from public copy)

- 3 universities, 11 exams, paid adoption, 441 attempts, 350+ users  
See `docs/evidence-ledger.md`.

## Broken / weak links

| Link | Status | Note |
|---|---|---|
| https://justincho.dev/ | 200 | OK |
| Resume PDFs | 200 | OK |
| https://quest-on.app/ | 200 | Not linked on current site |
| https://gtec-board.org/ | 200 | OK |
| https://design3dprinter.vercel.app/ | 200 | OK |
| https://github.com/jcmaker/GtecBoard | 404 public | Repo is **private** |
| https://github.com/jcmaker/prd-maker | 200 | Not featured on home |
| Quest-On live on cards | empty string | Missing |

## Mobile / responsive notes (before screenshots)

Captured at 1440×900, 1280×800, 768×1024, 390×844, 360×800 → `docs/screenshots/before/`.

- Sidebar stacks above content on mobile (OK) but hero identity is weak (“Software Engineer…”)
- Project cards only show name + one problem line — role/impact missing
- Long English lines wrap; no critical overflow observed in before captures
- Sticky sidebar on desktop is fine; content width is readable

## Accessibility issues

- Infinite looping name typing animation (`loop={true}`) distracts and fights readability
- Magnetic social icons may confuse pointer users; need reduced-motion / keyboard safety
- Focus-visible styles not clearly customized
- No skip-to-content link
- Language toggle uses Switch but page is fully client-rendered; crawlers get English only
- HTML `lang` incorrect until client hydration
- Icon-only social links have aria-labels (good)

## SEO issues

- Generic title/description
- No `/en` `/ko` routes → crawlers cannot reliably index Korean
- No sitemap.xml / robots.txt in repo
- Project metadata English-only
- No Person JSON-LD
- Quest-On missing live URL / OG imagery for most projects

## PDF issues

- Title: Software Engineer · Student Founder (wrong positioning)
- No Education section
- Too many projects in dense type; Quest-On duplicated
- Still says “zero downtime”
- Claude Code listed as a major skill row
- Korean PDF OK for glyphs; selectable text works (`pdftotext`)
- Manual HTML → PDF pipeline not reproducible via npm script
- Contact font at 9.5px (edge of brief’s minimum)

## Fix priority

1. **P0 — Positioning & facts:** AI Product Engineer identity; remove CTO stacking, LangChain, zero-downtime, sales attribution; conservative metrics only
2. **P0 — Content SSOT:** single content module feeding site + resume
3. **P0 — Resume rebuild:** 1-page A4 EN/KO with Education; generate via Playwright
4. **P1 — Homepage IA:** Hero, Proof, Featured (≤4), Experience, How I Work, Additional, Education/Awards, Skills, Contact
5. **P1 — Case studies:** expand Quest-On / Printer / GTEC / PRD Maker; Clear Box as In progress
6. **P1 — Locale routes + metadata:** `/en`, `/ko`, hreflang, OG, sitemap, robots
7. **P2 — A11y/perf:** reduce motion, focus styles, next/image, drop infinite typing
8. **P2 — Tests:** content parity, link checks, PDF verify, e2e smoke
