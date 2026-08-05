import assert from "node:assert/strict";
import {
  awards,
  experience,
  getFeaturedProjects,
  getProject,
  METRICS,
  projects,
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

test("featured projects <= 4", () => {
  assert.ok(getFeaturedProjects().length <= 4);
  assert.equal(getFeaturedProjects()[0]?.slug, "quest-on");
});

test("featured projects have role, status, impact or lab exception", () => {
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

test("experience uses Lead Product Engineer", () => {
  const titleEn = t(experience[0].title, "en");
  const titleKo = t(experience[0].title, "ko");
  assert.match(titleEn, /Lead Product Engineer/);
  assert.match(titleKo, /리드 프로덕트 엔지니어/);
  assert.doesNotMatch(titleEn, /CTO/);
});

test("conservative metrics only", () => {
  assert.equal(METRICS.academicPilots, "2");
  assert.equal(METRICS.printerStudentsPerSemester, "~400");
  const blob = JSON.stringify({ projects, experience, awards });
  assert.doesNotMatch(blob, /350\+/);
  assert.doesNotMatch(blob, /\b441\b/);
  assert.doesNotMatch(blob, /zero-downtime/i);
  assert.doesNotMatch(blob, /LangChain/);
  assert.doesNotMatch(blob, /Software Engineer based in Seoul/);
  assert.doesNotMatch(blob, /CTO & Lead Engineer/);
  assert.doesNotMatch(blob, /Vibe Coding/);
  assert.doesNotMatch(blob, /TODO|TBD|lorem ipsum/i);
});

test("GTEC Board has live link and no public github", () => {
  const board = getProject("gtec-board");
  assert.ok(board?.links.live);
  assert.equal(board?.links.github, undefined);
});

test("Quest-On has live link", () => {
  assert.equal(getProject("quest-on")?.links.live, "https://quest-on.app");
});

test("external URLs look valid", () => {
  for (const project of projects) {
    for (const url of [project.links.live, project.links.github]) {
      if (!url) continue;
      assert.ok(/^https?:\/\//.test(url));
    }
  }
});

if (!process.exitCode) {
  console.log("Content tests passed");
}
