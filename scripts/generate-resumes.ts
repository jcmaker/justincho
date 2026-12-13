import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import {
  EDUCATION,
  experience,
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

function renderResume(lang: Language) {
  const copy = getResumeCopy(lang);
  const name = lang === "ko" ? PROFILE.nameKo : PROFILE.nameEn;
  const title = lang === "ko" ? PROFILE.titleKo : PROFILE.titleEn;
  const subtitle = lang === "ko" ? PROFILE.subtitleKo : PROFILE.subtitleEn;
  const location = lang === "ko" ? PROFILE.locationKo : PROFILE.locationEn;
  const projects = getResumeProjects(lang);
  const awards = getResumeAwards();

  const experienceHtml = experience
    .map(
      (job) => `
      <div class="job">
        <div class="job-head">
          <span class="job-title">${escapeHtml(t(job.title, lang))}</span>
          <span class="job-meta">${escapeHtml(t(job.when, lang))}</span>
        </div>
        <ul>
          ${job.bullets.map((b) => `<li>${escapeHtml(t(b, lang))}</li>`).join("")}
        </ul>
      </div>`,
    )
    .join("");

  const projectHtml = projects
    .map((p) => {
      const linksHtml = p.links
        .map(
          (url) =>
            `<a href="${escapeHtml(url)}">${escapeHtml(formatLinkLabel(url))}</a>`,
        )
        .join('<span class="sep"> · </span>');
      return `
      <div class="proj">
        <div class="proj-head">
          <div><span class="proj-name">${escapeHtml(p.name)}</span> <span class="proj-role">· ${escapeHtml(p.role)}</span></div>
          ${p.period ? `<span class="job-meta">${escapeHtml(p.period)}</span>` : ""}
        </div>
        <div class="proj-desc">${escapeHtml(p.summary)}</div>
        <div class="proj-meta"><span>Tech: ${escapeHtml(p.tech)}</span>${linksHtml ? `<span class="sep"> | </span><span class="proj-links">${linksHtml}</span>` : ""}</div>
      </div>`;
    })
    .join("");

  const skillsRows = skillGroups
    .map(
      (g) => `
      <div class="k">${escapeHtml(t(g.label, lang))}</div>
      <div class="v">${escapeHtml(g.items.join(", "))}</div>`,
    )
    .join("");

  const awardHtml = awards
    .map(
      (a) =>
        `<li><span class="yr">${escapeHtml(a.year)}</span><span class="aw-text">${escapeHtml(t(a.name, lang))}</span></li>`,
    )
    .join("");

  const schoolLine =
    lang === "ko"
      ? `${EDUCATION.schoolKo} — ${EDUCATION.departmentKo}`
      : `${EDUCATION.schoolEn} — ${EDUCATION.departmentEn}`;
  const eduMeta =
    lang === "ko"
      ? `${EDUCATION.periodKo} · ${EDUCATION.gpaKo}`
      : `${EDUCATION.periodEn} · ${EDUCATION.gpaEn}`;
  const eduNote = lang === "ko" ? EDUCATION.noteKo : EDUCATION.noteEn;

  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(name)} — ${escapeHtml(title)}</title>
    <style>
      :root {
        --ink: #14161a;
        --body: #272b33;
        --muted: #555b66;
        --line: #d9dde3;
        --accent: #14161a;
      }
      * { box-sizing: border-box; }
      html, body { margin: 0; padding: 0; }
      body {
        font-family: ${
          lang === "ko"
            ? '"Apple SD Gothic Neo", "Malgun Gothic", -apple-system, "Helvetica Neue", Arial, sans-serif'
            : '-apple-system, "Helvetica Neue", Arial, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
        };
        color: var(--body);
        font-size: ${lang === "ko" ? "9.4px" : "9.5px"};
        line-height: ${lang === "ko" ? "1.43" : "1.4"};
        ${lang === "ko" ? "word-break: keep-all;" : ""}
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .page {
        width: 210mm;
        min-height: 297mm;
        margin: 0 auto;
        padding: 12mm 14mm;
      }
      header {
        border-bottom: 2px solid var(--accent);
        padding-bottom: 7px;
        margin-bottom: 9px;
      }
      .header-top {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 12px;
      }
      h1 {
        font-size: 22px;
        color: var(--ink);
        margin: 0;
        letter-spacing: -0.3px;
        line-height: 1.15;
      }
      .role {
        font-size: 11px;
        color: var(--ink);
        font-weight: 700;
        margin: 0;
      }
      .sub {
        font-size: 9.3px;
        color: var(--muted);
        margin: 2.5px 0 5px;
      }
      .contact {
        font-size: 9.1px;
        color: var(--muted);
        display: flex;
        flex-wrap: wrap;
        gap: 2px 8px;
      }
      .contact a { color: var(--muted); text-decoration: none; }
      .sep { color: #9aa2ae; }
      h2 {
        font-size: 10px;
        ${lang === "ko" ? "" : "text-transform: uppercase; letter-spacing: 0.45px;"}
        color: var(--accent);
        border-bottom: 1px solid var(--line);
        padding-bottom: 2.5px;
        margin: 9.5px 0 5.5px;
        font-weight: 800;
      }
      .summary {
        color: var(--body);
        margin: 0;
      }
      .job {
        margin-bottom: 7.5px;
      }
      .job:last-child {
        margin-bottom: 0;
      }
      .job-head, .proj-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 10px;
      }
      .job-title {
        font-weight: 700;
        font-size: 10.2px;
        color: var(--ink);
      }
      .job-meta {
        color: var(--muted);
        font-size: 9px;
        white-space: nowrap;
        flex-shrink: 0;
      }
      ul {
        margin: 3px 0 0;
        padding-left: 14px;
      }
      li {
        margin-bottom: 2.5px;
      }
      li:last-child {
        margin-bottom: 0;
      }
      .proj {
        margin-bottom: 6px;
      }
      .proj:last-child {
        margin-bottom: 0;
      }
      .proj-name {
        font-weight: 700;
        font-size: 9.8px;
        color: var(--ink);
      }
      .proj-role {
        color: var(--muted);
        font-size: 9px;
      }
      .proj-desc {
        margin-top: 1.5px;
        color: var(--body);
      }
      .proj-meta {
        margin-top: 1.5px;
        color: var(--muted);
        font-size: 8.7px;
      }
      .proj-links a {
        color: var(--muted);
        text-decoration: none;
      }
      .edu-note {
        color: var(--muted);
        margin: 2px 0 0;
        font-size: 9px;
      }
      .two {
        display: grid;
        grid-template-columns: 0.82fr 1.18fr;
        gap: 0 18px;
      }
      .skills-grid {
        display: grid;
        grid-template-columns: ${lang === "ko" ? "78px" : "94px"} 1fr;
        gap: 3px 8px;
      }
      .skills-grid .k {
        font-weight: 700;
        color: var(--ink);
        font-size: 8.9px;
      }
      .skills-grid .v {
        color: var(--muted);
        font-size: 8.9px;
      }
      .awards {
        list-style: none;
        padding-left: 0;
        margin: 0;
      }
      .awards li {
        display: flex;
        gap: 6px;
        margin-bottom: 2.8px;
        font-size: 8.9px;
      }
      .awards .yr {
        flex-shrink: 0;
        width: 28px;
        font-weight: 700;
        color: var(--ink);
      }
      .awards .aw-text {
        color: var(--body);
      }
      @page { size: A4; margin: 0; }
    </style>
  </head>
  <body>
    <div class="page">
      <header>
        <div class="header-top">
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
      </header>

      <section>
        <h2>${escapeHtml(copy.headings.summary)}</h2>
        <p class="summary">${escapeHtml(copy.summary)}</p>
      </section>

      <section>
        <h2>${escapeHtml(copy.headings.experience)}</h2>
        ${experienceHtml}
      </section>

      <section>
        <h2>${escapeHtml(copy.headings.projects)}</h2>
        ${projectHtml}
      </section>

      <section>
        <h2>${escapeHtml(copy.headings.education)}</h2>
        <div class="job-head">
          <span class="job-title">${escapeHtml(schoolLine)}</span>
          <span class="job-meta">${escapeHtml(eduMeta)}</span>
        </div>
        <p class="edu-note">${escapeHtml(eduNote)}</p>
      </section>

      <div class="two">
        <section>
          <h2>${escapeHtml(copy.headings.skills)}</h2>
          <div class="skills-grid">${skillsRows}</div>
        </section>
        <section>
          <h2>${escapeHtml(copy.headings.awards)}</h2>
          <ul class="awards">${awardHtml}</ul>
        </section>
      </div>
    </div>
  </body>
</html>`;
}

async function main() {
  mkdirSync(join(root, "public"), { recursive: true });

  const enHtml = renderResume("en");
  const koHtml = renderResume("ko");
  const enPath = join(root, "public", "resume.html");
  const koPath = join(root, "public", "resume-ko.html");
  writeFileSync(enPath, enHtml, "utf8");
  writeFileSync(koPath, koHtml, "utf8");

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
  await browser.close();

  console.log("Generated resume HTML + PDF (en/ko)");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
