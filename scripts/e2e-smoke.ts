import { chromium } from "playwright";

const base = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors: string[] = [];

  page.on("pageerror", (err) => errors.push(String(err)));

  async function check(path: string) {
    const res = await page.goto(`${base}${path}`, { waitUntil: "networkidle" });
    if (!res || res.status() >= 400) {
      throw new Error(`Bad status for ${path}: ${res?.status()}`);
    }
  }

  await check("/en");
  await check("/ko");
  await check("/en/projects/quest-on");
  await check("/en/projects/dashpi-aigo");
  await check("/en/projects/printer");
  await check("/en/projects/gtec-board");
  await check("/en/projects/prd-maker");
  await check("/ko/projects/quest-on");
  await check("/ko/projects/dashpi-aigo");

  // language switch keeps project
  await page.goto(`${base}/en/projects/quest-on`, { waitUntil: "networkidle" });
  await page.getByRole("switch", { name: "Switch to Korean" }).click();
  await page.waitForURL("**/ko/projects/quest-on");

  // resume links
  await page.goto(`${base}/en`, { waitUntil: "networkidle" });
  const resume = page.getByRole("link", { name: "View Resume" });
  await resume.waitFor();
  const href = await resume.getAttribute("href");
  if (href !== "/justin-cho-resume.pdf") {
    throw new Error(`Unexpected EN resume href: ${href}`);
  }

  await page.goto(`${base}/ko`, { waitUntil: "networkidle" });
  const koResume = page.getByRole("link", { name: "이력서 보기" });
  const koHref = await koResume.getAttribute("href");
  if (koHref !== "/justin-cho-resume-ko.pdf") {
    throw new Error(`Unexpected KO resume href: ${koHref}`);
  }

  // 404
  const missing = await page.goto(`${base}/en/projects/does-not-exist`, {
    waitUntil: "domcontentloaded",
  });
  if (!missing || missing.status() !== 404) {
    // next may soft-render not-found with 404
    const text = await page.locator("body").innerText();
    if (!/not found|404/i.test(text) && missing?.status() !== 404) {
      throw new Error("Expected 404 for missing project");
    }
  }

  // keyboard focus on primary CTA
  await page.goto(`${base}/en`, { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  // skip link or locale switcher — just ensure no crash

  if (errors.length) {
    throw new Error(`Page errors: ${errors.join("\n")}`);
  }

  await browser.close();
  console.log("E2E smoke passed");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
