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

function renderResume(lang: Language) {
  const copy = getResumeCopy(lang);
  const name = lang === "ko" ? PROFILE.nameKo : PROFILE.nameEn;
  const title = lang === "ko" ? PROFILE.titleKo : PROFILE.titleEn;
  const subtitle = lang === "ko" ? PROFILE.subtitleKo : PROFILE.subtitleEn;
  const location = lang === "ko" ? PROFILE.locationKo : PROFILE.locationEn;
  const job = experience[0];
  const projects = getResumeProjects(lang);
  const awards = getResumeAwards();

  const skillsRows = skillGroups
    .filter((g) => g.id !== "embedded")
    .map(
      (g) => `
      <div class="k">${escapeHtml(t(g.label, lang))}</div>
      <div class="v">${escapeHtml(g.items.join(", "))}</div>`,
    )
    .join("");

  const projectHtml = projects
    .map((p) => {
      const links = [p.live, p.github].filter(Boolean).join(" · ");
      const statusNote =
        p.status === "in-progress"
          ? lang === "ko"
            ? " (진행 중)"
            : " (In progress)"
          : "";
      return `
      <div class="proj">
        <div><span class="proj-name">${escapeHtml(p.name)}${statusNote}</span> — ${escapeHtml(p.oneLine)}</div>
        <div class="proj-stack">${escapeHtml(p.role)}${p.impact ? ` · ${escapeHtml(p.impact)}` : ""}</div>
        <div class="proj-stack">Tech: ${escapeHtml(p.tech)}</div>
        ${links ? `<div class="proj-link">${escapeHtml(links)}</div>` : ""}
      </div>`;
    })
    .join("");

  const awardHtml = awards
    .map(
      (a) =>
        `<li><span class="yr">${escapeHtml(a.year)}</span> ${escapeHtml(t(a.name, lang))}</li>`,
    )
    .join("");

  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(name)} — ${escapeHtml(title)}</title>
    <style>
      :root {
        --ink: #14161a;
        --muted: #555b66;
        --line: #d9dde3;
        --accent: #1a1a1a;
      }
      * { box-sizing: border-box; }
      html, body { margin: 0; padding: 0; }
      body {
        font-family: ${
          lang === "ko"
            ? '"Apple SD Gothic Neo", "Malgun Gothic", -apple-system, "Helvetica Neue", Arial, sans-serif'
            : '-apple-system, "Helvetica Neue", Arial, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
        };
        color: var(--ink);
        font-size: 10.2px;
        line-height: 1.45;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .page {
        width: 210mm;
        min-height: 297mm;
        margin: 0 auto;
        padding: 12mm 14mm;
      }
      header { border-bottom: 2px solid var(--accent); padding-bottom: 8px; margin-bottom: 10px; }
      h1 { font-size: 24px; margin: 0 0 2px; letter-spacing: -0.3px; }
      .role { font-size: 11.5px; color: var(--muted); font-weight: 600; margin: 0 0 2px; }
      .sub { font-size: 9.8px; color: var(--muted); margin: 0 0 6px; }
      .contact { font-size: 9.8px; color: var(--muted); display: flex; flex-wrap: wrap; gap: 4px 10px; }
      .contact a { color: var(--muted); text-decoration: none; }
      .contact span.sep { color: var(--line); }
      h2 {
        font-size: 10.5px;
        ${lang === "ko" ? "" : "text-transform: uppercase;"}
        color: var(--accent);
        border-bottom: 1px solid var(--line);
        padding-bottom: 3px;
        margin: 11px 0 6px;
        font-weight: 800;
      }
      .summary { color: var(--muted); margin: 0; }
      .job-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
      .job-title { font-weight: 700; font-size: 11px; }
      .job-meta { color: var(--muted); font-size: 9.8px; white-space: nowrap; }
      ul { margin: 4px 0 0; padding-left: 15px; }
      li { margin-bottom: 2.5px; }
      .proj { margin-bottom: 7px; }
      .proj-name { font-weight: 700; }
      .proj-stack { color: var(--muted); }
      .proj-link { color: var(--muted); font-size: 9.5px; }
      .skills-grid { display: grid; grid-template-columns: 110px 1fr; gap: 3px 10px; }
      .skills-grid .k { font-weight: 700; }
      .skills-grid .v { color: var(--muted); }
      .awards .yr { display: inline-block; min-width: 34px; font-weight: 700; }
      .two { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 0 22px; }
      .edu-note { color: var(--muted); margin: 2px 0 0; }
      @page { size: A4; margin: 0; }
    </style>
  </head>
  <body>
    <div class="page">
      <header>
        <h1>${escapeHtml(name)}</h1>
        <p class="role">${escapeHtml(title)}</p>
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
        <div class="job">
          <div class="job-head">
            <span class="job-title">${escapeHtml(t(job.title, lang))}</span>
            <span class="job-meta">${escapeHtml(t(job.when, lang))}</span>
          </div>
          <ul>
            ${job.bullets.map((b) => `<li>${escapeHtml(t(b, lang))}</li>`).join("")}
          </ul>
        </div>
      </section>

      <section>
        <h2>${escapeHtml(copy.headings.projects)}</h2>
        ${projectHtml}
      </section>

      <section>
        <h2>${escapeHtml(copy.headings.education)}</h2>
        <div class="job-head">
          <span class="job-title">${escapeHtml(lang === "ko" ? EDUCATION.schoolKo : EDUCATION.schoolEn)}</span>
          <span class="job-meta">${escapeHtml(lang === "ko" ? EDUCATION.periodKo : EDUCATION.periodEn)}</span>
        </div>
        <div>${escapeHtml(lang === "ko" ? EDUCATION.departmentKo : EDUCATION.departmentEn)}</div>
        <p class="edu-note">${escapeHtml(lang === "ko" ? EDUCATION.noteKo : EDUCATION.noteEn)}</p>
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
