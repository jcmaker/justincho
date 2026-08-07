import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const files = [
  {
    path: join(root, "public", "justin-cho-resume.pdf"),
    mustInclude: [
      "Justin Cho",
      "AI Product Engineer",
      "Quest-On",
      "Lead Product Engineer",
      "SUMMARY",
      "EXPERIENCE",
      "SELECTED PROJECTS",
      "EDUCATION",
      "TECHNICAL SKILLS",
      "AWARDS & SELECTIONS",
      "jcmaker0627@gmail.com",
      "justincho.dev",
    ],
    mustExclude: [
      "Software Engineer based in Seoul",
      "CTO & Lead Engineer",
      "zero-downtime",
      "zero downtime",
      "LangChain",
      "Vibe Coding",
      "Student Founder",
    ],
  },
  {
    path: join(root, "public", "justin-cho-resume-ko.pdf"),
    mustInclude: [
      "조준형",
      "AI 프로덕트 엔지니어",
      "Quest-On",
      "리드 프로덕트 엔지니어",
      "소개",
      "경력",
      "주요 프로젝트",
      "학력",
      "기술",
      "수상 및 선정",
      "경기과학기술대학교",
    ],
    mustExclude: [
      "Software Engineer based in Seoul",
      "CTO & Lead Engineer",
      "무중단",
      "LangChain",
      "Vibe Coding",
      "학생 창업",
    ],
  },
];

function pdfText(path) {
  return execFileSync("pdftotext", [path, "-"], { encoding: "utf8" });
}

function pdfPages(path) {
  const raw = execFileSync("pdfinfo", [path], { encoding: "utf8" });
  const match = raw.match(/Pages:\s+(\d+)/);
  return match ? Number(match[1]) : -1;
}

let failed = false;

for (const file of files) {
  if (!existsSync(file.path)) {
    console.error(`Missing ${file.path}`);
    failed = true;
    continue;
  }

  const size = statSync(file.path).size;
  if (size < 5_000 || size > 2_000_000) {
    console.error(`Unexpected size for ${file.path}: ${size}`);
    failed = true;
  }

  const pages = pdfPages(file.path);
  if (pages !== 1) {
    console.error(`${file.path} page count = ${pages}, expected 1`);
    failed = true;
  }

  const text = pdfText(file.path);
  for (const needle of file.mustInclude) {
    if (!text.includes(needle)) {
      console.error(`${file.path} missing: ${needle}`);
      failed = true;
    }
  }
  for (const needle of file.mustExclude) {
    if (text.toLowerCase().includes(needle.toLowerCase())) {
      console.error(`${file.path} should not include: ${needle}`);
      failed = true;
    }
  }

  console.log(`OK ${file.path} (${pages} page, ${size} bytes)`);
}

if (failed) process.exit(1);
console.log("Resume verification passed");
