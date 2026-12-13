import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

const commonExclusions = [
  "Software Engineer based in Seoul",
  "CTO & Lead Engineer",
  "zero-downtime",
  "zero downtime",
  "무중단",
  "LangChain",
  "securing pilots",
  "Vibe Coding",
  "Student Founder",
  "학생 창업",
  "AI창업드론아이디어경진대회",
  "국회의원상",
  "10-2026-0127370",
  "KoreaIT Academy",
  "1999.06",
  "github.com/jcmaker/GtecBoard",
  "rizz-lms",
  "Convex",
  "Vercel AI SDK",
];

const files = [
  {
    path: join(root, "public", "justin-cho-resume.pdf"),
    expectedPages: 1,
    mustInclude: [
      "Justin Cho",
      "Full-stack Engineer · Applied AI",
      "GlowUpRizz — Software Engineer",
      "Mua Class",
      "Quest-On",
      "Lead Product Engineer",
      "DashPi / AIGO",
      "FastAPI",
      "MCP",
      "Pytest",
      "Orca (Multi-Agent)",
      "3D Printer Management System",
      "PRD Maker",
      "GTEC Board",
      "17 GitHub Stars",
      "441",
      "GPA 3.95 / 4.5",
      "Feb 2027 (Expected)",
      "Minister's Award",
      "SUMMARY",
      "EXPERIENCE",
      "SELECTED PROJECTS",
      "TECHNICAL SKILLS",
      "HONORS & EDUCATION",
      "Core & Frontend",
      "Backend & AI",
      "Infra & AI Dev",
      "jcmaker0627@gmail.com",
      "justincho.dev",
    ],
    mustExclude: [
      ...commonExclusions,
      "GlowUpRizz — Full-stack Engineer",
      "GlowUpRizz — Developer",
    ],
  },
  {
    path: join(root, "public", "justin-cho-resume-ko.pdf"),
    expectedPages: 1,
    mustInclude: [
      "조준형",
      "풀스택 개발자 · Applied AI",
      "글로우업리즈 (GlowUpRizz) — 소프트웨어 개발자",
      "무아클래스",
      "Quest-On",
      "리드 프로덕트 엔지니어",
      "DashPi / AIGO",
      "FastAPI",
      "MCP",
      "Pytest",
      "Orca (Multi-Agent)",
      "3D 프린터 관리 시스템",
      "PRD Maker",
      "GTEC Board",
      "17 Stars",
      "441회",
      "학점 3.95 / 4.5",
      "2027.02 (졸업 예정)",
      "산업통상부 장관상",
      "소개",
      "경력",
      "주요 프로젝트",
      "기술 스택",
      "수상 및 학력",
      "Core & Frontend",
      "Backend & AI",
      "Infra & AI Dev",
      "경기과학기술대학교",
    ],
    mustExclude: [
      ...commonExclusions,
      "글로우업리즈 (GlowUpRizz) — 풀스택 개발자",
      "글로우업리즈 (GlowUpRizz) — 개발자",
    ],
  },
  {
    path: join(root, "public", "justin-cho-resume-ko-2p.pdf"),
    expectedPages: 2,
    mustInclude: [
      "조준형",
      "풀스택 개발자 · Applied AI",
      "글로우업리즈 (GlowUpRizz) — 소프트웨어 개발자",
      "무아클래스",
      "Quest-On",
      "리드 프로덕트 엔지니어",
      "2 / 2 · 주요 프로젝트 및 수상",
      "DashPi / AIGO",
      "FastAPI",
      "MCP",
      "Pytest",
      "Orca (Multi-Agent)",
      "3D 프린터 관리 시스템",
      "PRD Maker",
      "GTEC Board",
      "gtec-board.org",
      "17 Stars",
      "441회",
      "학점 3.95 / 4.5",
      "2027.02 (졸업 예정)",
      "산업통상부 장관상",
      "SNAAC",
      "핵심 기술",
      "수상 및 선정",
      "학력",
    ],
    mustExclude: [
      ...commonExclusions,
      "글로우업리즈 (GlowUpRizz) — 풀스택 개발자",
      "글로우업리즈 (GlowUpRizz) — 개발자",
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
  if (pages !== file.expectedPages) {
    console.error(
      `${file.path} page count = ${pages}, expected ${file.expectedPages}`,
    );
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

  console.log(
    `OK ${file.path} (${pages} page${pages > 1 ? "s" : ""}, ${size} bytes)`,
  );
}

if (failed) process.exit(1);
console.log("Resume verification passed");
