import assert from "node:assert/strict";
import {
  awards,
  compactAwards,
  EDUCATION,
  experience,
  getFeaturedProjects,
  getProject,
  METRICS,
  PROFILE,
  projects,
  skillGroups,
  t,
} from "../content";

function test(name: string, fn: () => void) {
  try {
    fn();
    console.log(`✓ ${name}`);
  } catch (error) {
    console.error(`✗ ${name}`);
    console.error(error);
    process.exitCode = 1;
  }
}

test("project slugs are unique", () => {
  const slugs = projects.map((p) => p.slug);
  assert.equal(slugs.length, new Set(slugs).size);
});

test("featured projects <= 4 with Quest-On first and DashPi/AIGO featured", () => {
  const featured = getFeaturedProjects();
  assert.ok(featured.length <= 4);
  assert.equal(featured[0]?.slug, "quest-on");
  assert.ok(featured.some((p) => p.slug === "dashpi-aigo"));
});

test("featured projects have role, status, impact and <= 5 card technologies", () => {
  for (const project of getFeaturedProjects()) {
    assert.ok(t(project.role, "en").length > 0);
    assert.ok(project.status);
    assert.ok(project.cardTechnologies.length <= 5);
    assert.ok(project.screenshots.every((s) => s.alt.en && s.alt.ko));
  }
});

test("en/ko parity for project strings", () => {
  for (const project of projects) {
    assert.ok(project.name.en && project.name.ko);
    assert.ok(project.oneLine.en && project.oneLine.ko);
    assert.ok(project.problem.en && project.problem.ko);
    assert.ok(project.role.en && project.role.ko);
  }
});

test("experience lists GlowUpRizz Software Engineer first and Quest-On Lead Product Engineer second", () => {
  assert.equal(experience.length, 2);
  assert.equal(experience[0]?.id, "glowuprizz");
  assert.equal(experience[1]?.id, "quest-on");

  const glowEn = t(experience[0].title, "en");
  const glowKo = t(experience[0].title, "ko");
  assert.equal(glowEn, "GlowUpRizz — Software Engineer");
  assert.equal(glowKo, "글로우업리즈 (GlowUpRizz) — 소프트웨어 개발자");
  assert.match(t(experience[0].bullets[0], "en"), /Mua Class/);
  assert.match(t(experience[0].bullets[0], "ko"), /무아클래스/);
  assert.match(t(experience[0].compactBullets[0], "en"), /Mua Class/);
  assert.match(t(experience[0].compactBullets[0], "ko"), /무아클래스/);

  const questEn = t(experience[1].title, "en");
  const questKo = t(experience[1].title, "ko");
  assert.match(questEn, /Lead Product Engineer/);
  assert.match(questKo, /리드 프로덕트 엔지니어/);
  assert.doesNotMatch(questEn, /CTO/);
});

test("skills use 3 compact rows with FastAPI/MCP/Pytest/Orca and exclude Convex & Vercel AI SDK", () => {
  assert.equal(skillGroups.length, 3);
  assert.deepEqual(
    skillGroups.map((g) => g.label.en),
    ["Core & Frontend", "Backend & AI", "Infra & AI Dev"],
  );
  const skillsBlob = JSON.stringify(skillGroups);
  assert.match(skillsBlob, /FastAPI/);
  assert.match(skillsBlob, /\bMCP\b/);
  assert.match(skillsBlob, /Pytest/);
  assert.match(skillsBlob, /Orca \(Multi-Agent\)/);
  assert.doesNotMatch(skillsBlob, /Convex/i);
  assert.doesNotMatch(skillsBlob, /Vercel AI SDK/i);
});

test("verified Dec 2026 metrics and strict exclusion guards", () => {
  assert.equal(METRICS.universitiesCount, "4");
  assert.equal(METRICS.cumulativeAttempts, "441");
  assert.equal(METRICS.instructorReuseRate, "3/3 (100%)");
  assert.equal(METRICS.dashpiPythonTests, 207);
  assert.equal(METRICS.printerStudentsPerSemester, "~400");
  assert.equal(METRICS.prdMakerStars, 17);
  assert.equal(METRICS.prdMakerForks, 8);
  assert.equal(METRICS.coreE2eWindow, "< 1 mo");
  assert.equal(EDUCATION.gpaEn, "GPA 3.95 / 4.5");
  assert.equal(EDUCATION.gpaKo, "학점 3.95 / 4.5");
  assert.equal(compactAwards.length, 4);

  const blob = JSON.stringify({
    PROFILE,
    EDUCATION,
    projects,
    experience,
    awards,
    compactAwards,
    skillGroups,
  });
  assert.doesNotMatch(blob, /350\+/);
  assert.doesNotMatch(blob, /zero-downtime|zero downtime|무중단/i);
  assert.doesNotMatch(blob, /LangChain/i);
  assert.doesNotMatch(blob, /securing pilots/i);
  assert.doesNotMatch(blob, /Software Engineer based in Seoul/);
  assert.doesNotMatch(blob, /CTO & Lead Engineer/);
  assert.doesNotMatch(blob, /Vibe Coding/);
  assert.doesNotMatch(blob, /TODO|TBD|lorem ipsum/i);
  assert.doesNotMatch(blob, /production-ready MVP/i);
  assert.doesNotMatch(blob, /프로덕션 수준의 MVP/);
  assert.doesNotMatch(blob, /AI창업드론아이디어경진대회|국회의원상/);
  assert.doesNotMatch(blob, /10-2026-0127370/);
  assert.doesNotMatch(blob, /1999\.06/);
  assert.doesNotMatch(blob, /KoreaIT Academy/);
  assert.doesNotMatch(blob, /rizz-lms/i);
});

test("Quest-On narrative separates core E2E from hardening", () => {
  const quest = getProject("quest-on");
  assert.ok(quest?.phases?.length === 4);
  const questExp = experience.find((item) => item.id === "quest-on");
  assert.ok(questExp);
  const first = t(questExp.bullets[0], "ko");
  assert.match(first, /1개월/);
  assert.match(first, /3개월/);
  assert.doesNotMatch(first, /프로덕션 수준의 MVP/);
});

test("DashPi / AIGO is shipped with FastAPI, both GitHub repos, and 3x 1st-place attribution", () => {
  const dashpi = getProject("dashpi-aigo");
  assert.ok(dashpi);
  assert.equal(dashpi.status, "production");
  assert.ok(dashpi.technologies.includes("FastAPI"));
  assert.ok(dashpi.resumeTech?.includes("FastAPI"));
  assert.ok(dashpi.compactTech?.includes("FastAPI"));
  assert.equal(dashpi.links.github, "https://github.com/jcmaker/aigo");
  assert.equal(
    dashpi.links.githubSecondary,
    "https://github.com/jcmaker/DashPi",
  );
  const localCreatorAward = awards.find((a) =>
    a.name.ko.includes("로컬크리에이터"),
  );
  assert.ok(localCreatorAward);
  assert.match(localCreatorAward.name.ko, /DashPi\/AIGO/);
  assert.match(localCreatorAward.name.en, /DashPi\/AIGO/);
});

test("GTEC Board has live link, no public github, and no Convex/Vercel AI SDK in resume tech", () => {
  const board = getProject("gtec-board");
  assert.ok(board?.links.live);
  assert.equal(board?.links.github, undefined);
  assert.ok(!board?.resumeTech?.includes("Convex"));
  assert.ok(!board?.resumeTech?.includes("Vercel AI SDK"));
});

test("Quest-On has live link", () => {
  assert.equal(getProject("quest-on")?.links.live, "https://quest-on.app");
});

test("external URLs look valid", () => {
  for (const project of projects) {
    for (const url of [
      project.links.live,
      project.links.github,
      project.links.githubSecondary,
    ]) {
      if (!url) continue;
      assert.ok(/^https?:\/\//.test(url));
    }
  }
});

if (!process.exitCode) {
  console.log("Content tests passed");
}
