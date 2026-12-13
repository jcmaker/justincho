import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import {
  EDUCATION,
  experience,
  getCompactResumeAwards,
  getCompactResumeProjects,
  getResumeAwards,
  getResumeCopy,
  getResumeProjects,
  type Language,
  PROFILE,
  skillGroups,
  t,
} from "../content";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatLinkLabel(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

const BASE_CSS = `
  :root {
    --ink: #14161a;
    --muted: #525866;
    --subtle: #6b7280;
    --line: #d9dde3;
    --accent: #111827;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; }
  body {
    font-family: "Apple SD Gothic Neo", "Malgun Gothic", -apple-system, "Helvetica Neue", Arial, sans-serif;
    color: var(--ink);
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
    word-break: keep-all;
  }
  a { color: inherit; text-decoration: none; }
  .page {
    width: 210mm;
    margin: 0 auto;
    padding: 15mm 16mm;
  }
  header {
    border-bottom: 1.8px solid var(--accent);
    padding-bottom: 8px;
    margin-bottom: 12px;
  }
  .head-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
  }
  h1 { font-size: 22px; margin: 0; letter-spacing: -0.4px; font-weight: 800; }
  .role { font-size: 11.5px; font-weight: 700; color: var(--accent); margin: 0; }
  .sub { font-size: 9.6px; color: var(--muted); margin: 3px 0 6px; }
  .contact { font-size: 9.2px; color: var(--muted); display: flex; flex-wrap: wrap; gap: 4px 10px; }
  .contact span.sep { color: var(--line); }
  h2 {
    font-size: 10.2px;
    font-weight: 800;
    color: var(--accent);
    border-bottom: 1px solid var(--line);
    padding-bottom: 3px;
    margin: 13px 0 7px;
    letter-spacing: 0.02em;
  }
  .summary { color: #2b303a; margin: 0; line-height: 1.55; }
  .item { margin-bottom: 9px; }
  .item:last-child { margin-bottom: 0; }
  .item-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
  .item-title { font-weight: 700; color: var(--ink); }
  .item-role { font-weight: 500; color: var(--muted); font-size: 9.4px; }
  .item-meta { color: var(--muted); font-size: 9.2px; white-space: nowrap; }
  ul { margin: 4px 0 0; padding-left: 15px; }
  li { margin-bottom: 3px; }
  .tech { color: var(--subtle); font-size: 8.9px; margin-top: 3px; }
  .skills-grid { display: grid; grid-template-columns: 108px 1fr; gap: 4px 12px; }
  .skills-grid .k { font-weight: 700; color: var(--ink); }
  .skills-grid .v { color: var(--muted); }
  .awards { list-style: none; padding-left: 0; margin: 0; }
  .awards li { display: flex; gap: 10px; margin-bottom: 3.5px; }
  .awards .yr { font-weight: 700; min-width: 34px; color: var(--accent); }
  .note-link { color: var(--subtle); font-size: 9px; margin-top: 4px; }
  @page { size: A4; margin: 0; }
`;

function renderHeader(lang: Language) {
  const name = lang === "ko" ? PROFILE.nameKo : PROFILE.nameEn;
  const title = lang === "ko" ? PROFILE.titleKo : PROFILE.titleEn;
  const subtitle = lang === "ko" ? PROFILE.subtitleKo : PROFILE.subtitleEn;
  const location = lang === "ko" ? PROFILE.locationKo : PROFILE.locationEn;

  return `
  <header>
    <div class="head-top">
      <h1>${escapeHtml(name)}</h1>
      <p class="role">${escapeHtml(title)}</p>
    </div>
    <p class="sub">${escapeHtml(subtitle)}</p>
    <div class="contact">
      <span>${escapeHtml(location)}</span><span class="sep">|</span>
      <a href="mailto:${PROFILE.email}">${PROFILE.email}</a><span class="sep">|</span>
      <a href="${PROFILE.github}">${PROFILE.githubLabel}</a><span class="sep">|</span>
      <a href="${PROFILE.linkedin}">${PROFILE.linkedinLabel}</a><span class="sep">|</span>
      <a href="${PROFILE.portfolio}">${PROFILE.portfolioLabel}</a>
    </div>
  </header>`;
}

function renderSkillsGrid(lang: Language) {
  return skillGroups
    .map(
      (g) =>
        `<div class="k">${escapeHtml(t(g.label, lang))}</div><div class="v">${escapeHtml(g.resumeDisplay)}</div>`,
    )
    .join("\n      ");
}

function renderCompactResume(lang: Language) {
  const copy = getResumeCopy(lang);
  const name = lang === "ko" ? PROFILE.nameKo : PROFILE.nameEn;
  const title = lang === "ko" ? PROFILE.titleKo : PROFILE.titleEn;
  const projects = getCompactResumeProjects(lang);
  const awards = getCompactResumeAwards();

  const experienceHtml = experience
    .map(
      (job) => `
    <div class="item">
      <div class="item-head">
        <span class="item-title">${escapeHtml(t(job.title, lang))}</span>
        <span class="item-meta">${escapeHtml(t(job.when, lang))}</span>
      </div>
      <ul>
        ${job.compactBullets.map((b) => `<li>${escapeHtml(t(b, lang))}</li>`).join("\n        ")}
      </ul>
    </div>`,
    )
    .join("");

  const projectHtml = projects
    .map((p) => {
      const linkPart = p.links
        .map(
          (url) =>
            `<a href="${escapeHtml(url)}">${escapeHtml(formatLinkLabel(url))}</a>`,
        )
        .join(" · ");
      return `
    <div class="item">
      <div class="item-head">
        <span class="item-title">${escapeHtml(p.name)} <span class="item-role">· ${escapeHtml(p.role)}</span></span>
        ${p.period ? `<span class="item-meta">${escapeHtml(p.period)}</span>` : ""}
      </div>
      <ul>
        ${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n        ")}
      </ul>
      <div class="tech">${escapeHtml(p.tech)}${linkPart ? ` · ${linkPart}` : ""}</div>
    </div>`;
    })
    .join("");

  const awardHtml = awards
    .map(
      (a) =>
        `<li><span class="yr">${escapeHtml(a.year)}</span><span><strong>${escapeHtml(t(a.lead, lang))}</strong>${escapeHtml(t(a.detail, lang))}</span></li>`,
    )
    .join("\n      ");

  const eduMeta =
    lang === "ko"
      ? `${EDUCATION.periodKo} · ${EDUCATION.gpaKo}`
      : `${EDUCATION.periodEn} · ${EDUCATION.gpaEn}`;

  const variantCss =
    lang === "ko"
      ? `
body { font-size: 10px; line-height: 1.48; }
.item-title { font-size: 10.6px; }`
      : `
body {
  font-family: -apple-system, "Helvetica Neue", Arial, sans-serif;
  font-size: 9.9px;
  line-height: 1.42;
  word-break: normal;
}
h2 { text-transform: uppercase; letter-spacing: 0.05em; }
.item-title { font-size: 10.5px; }`;

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(name)} — ${escapeHtml(title)}</title>
<style>
${BASE_CSS}
${variantCss}
</style>
</head>
<body>
<div class="page">
  ${renderHeader(lang)}

  <section>
    <h2>${escapeHtml(copy.headings.summary)}</h2>
    <p class="summary">${escapeHtml(copy.compactSummary)}</p>
  </section>

  <section>
    <h2>${escapeHtml(copy.headings.experience)}</h2>
    ${experienceHtml}
  </section>

  <section>
    <h2>${escapeHtml(copy.headings.projects)}</h2>
    ${projectHtml}
    <p class="note-link">${escapeHtml(copy.moreProjectsNote)}</p>
  </section>

  <section>
    <h2>${escapeHtml(copy.headings.skills)}</h2>
    <div class="skills-grid">
      ${renderSkillsGrid(lang)}
    </div>
  </section>

  <section>
    <h2>${escapeHtml(copy.headings.honorsAndEducation)}</h2>
    <ul class="awards">
      ${awardHtml}
    </ul>
    <div class="item-head" style="margin-top:8px; padding-top:6px; border-top:1px dashed var(--line);">
      <span class="item-title" style="font-size:10px;">${escapeHtml(copy.educationCompactLine)}</span>
      <span class="item-meta">${escapeHtml(eduMeta)}</span>
    </div>
  </section>
</div>
</body>
</html>`;
}

function renderDetailedKoResume() {
  const lang: Language = "ko";
  const copy = getResumeCopy("ko");
  const projects = getResumeProjects("ko");
  const awards = getResumeAwards();

  const experienceHtml = experience
    .map(
      (job) => `
    <div class="item">
      <div class="item-head">
        <span class="item-title">${escapeHtml(t(job.title, lang))}</span>
        <span class="item-meta">${escapeHtml(t(job.when, lang))}</span>
      </div>
      <ul>
        ${job.bullets.map((b) => `<li>${escapeHtml(t(b, lang))}</li>`).join("\n        ")}
      </ul>
    </div>`,
    )
    .join("\n");

  const projectHtml = projects
    .map((p) => {
      const linkPart = p.links
        .map(
          (url) =>
            `<a href="${escapeHtml(url)}">${escapeHtml(formatLinkLabel(url))}</a>`,
        )
        .join(" · ");
      return `
    <div class="item">
      <div class="item-head">
        <span class="item-title">${escapeHtml(p.name)} <span class="item-role">· ${escapeHtml(p.role)}</span></span>
        ${p.period ? `<span class="item-meta">${escapeHtml(p.period)}</span>` : ""}
      </div>
      <ul>
        ${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n        ")}
      </ul>
      <div class="tech">Tech: ${escapeHtml(p.tech)}${linkPart ? ` · ${linkPart}` : ""}</div>
    </div>`;
    })
    .join("\n");

  const awardHtml = awards
    .map(
      (a) =>
        `<li><span class="yr">${escapeHtml(a.year)}</span><span><strong>${escapeHtml(t(a.lead, lang))}</strong>${escapeHtml(t(a.detail, lang))}</span></li>`,
    )
    .join("\n      ");

  const detailedCss = `
body { font-size: 10.5px; line-height: 1.56; }
.page { padding: 17mm 18mm; min-height: 297mm; page-break-after: always; }
.page:last-child { page-break-after: auto; }
h2 { font-size: 11px; margin: 16px 0 9px; padding-bottom: 4px; }
.item { margin-bottom: 14px; }
.item-title { font-size: 11.4px; }
li { margin-bottom: 5px; }
.tech { font-size: 9.3px; margin-top: 4px; }
.p2-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-bottom: 1px solid var(--line);
  padding-bottom: 6px;
  margin-bottom: 10px;
  color: var(--muted);
  font-size: 9.2px;
}
.awards li { margin-bottom: 5.5px; }`;

  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(PROFILE.nameKo)} — ${escapeHtml(PROFILE.titleKo)} (상세 2p)</title>
<style>
${BASE_CSS}
${detailedCss}
</style>
</head>
<body>
<div class="page">
  ${renderHeader("ko")}

  <section>
    <h2>${escapeHtml(copy.headings.summary)}</h2>
    <p class="summary">${escapeHtml(copy.summary)}</p>
  </section>

  <section>
    <h2>${escapeHtml(copy.headings.detailedSkills)}</h2>
    <div class="skills-grid">
      ${renderSkillsGrid("ko")}
    </div>
  </section>

  <section>
    <h2>${escapeHtml(copy.headings.experience)}</h2>
    ${experienceHtml}
  </section>

  <section>
    <h2>${escapeHtml(copy.headings.education)}</h2>
    <div class="item-head">
      <span class="item-title">${escapeHtml(`${EDUCATION.schoolKo} — ${EDUCATION.departmentKo}`)}</span>
      <span class="item-meta">${escapeHtml(`${EDUCATION.periodKo} · ${EDUCATION.gpaKo}`)}</span>
    </div>
    <div class="tech" style="color:var(--muted);">${escapeHtml(EDUCATION.noteKo)}</div>
  </section>
</div>

<div class="page">
  <div class="p2-header">
    <span><strong>${escapeHtml(PROFILE.nameKo)}</strong> · ${escapeHtml(PROFILE.titleKo)}</span>
    <span>${escapeHtml(copy.page2Label)}</span>
  </div>

  <section>
    <h2 style="margin-top:4px;">${escapeHtml(copy.headings.projects)}</h2>
    ${projectHtml}
  </section>

  <section>
    <h2>${escapeHtml(copy.headings.awards)}</h2>
    <ul class="awards">
      ${awardHtml}
    </ul>
  </section>
</div>
</body>
</html>`;
}

async function main() {
  mkdirSync(join(root, "public"), { recursive: true });

  const enHtml = renderCompactResume("en");
  const koHtml = renderCompactResume("ko");
  const ko2pHtml = renderDetailedKoResume();

  const enPath = join(root, "public", "resume.html");
  const koPath = join(root, "public", "resume-ko.html");
  const ko2pPath = join(root, "public", "resume-ko-2p.html");

  writeFileSync(enPath, enHtml, "utf8");
  writeFileSync(koPath, koHtml, "utf8");
  writeFileSync(ko2pPath, ko2pHtml, "utf8");

  const browser = await chromium.launch();
  const page = await browser.newPage();

  async function toPdf(htmlPath: string, pdfPath: string) {
    await page.goto(`file://${htmlPath}`, { waitUntil: "networkidle" });
    await page.pdf({
      path: pdfPath,
      format: "A4",
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
      preferCSSPageSize: true,
    });
  }

  await toPdf(enPath, join(root, "public", "justin-cho-resume.pdf"));
  await toPdf(koPath, join(root, "public", "justin-cho-resume-ko.pdf"));
  await toPdf(ko2pPath, join(root, "public", "justin-cho-resume-ko-2p.pdf"));
  await browser.close();

  console.log("Generated resume HTML + PDF (en 1p, ko 1p, ko 2p)");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
