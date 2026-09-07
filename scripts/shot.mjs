// Dev-only visual check harness.
//   node scripts/shot.mjs <path> <out.png> [width] [fullPage] [selector]
// Renders the running dev server at a given viewport so section output can be
// compared against the Figma frames. Pass a selector to capture one section.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

const [
  ,
  ,
  route = "/",
  out = "shots/page.png",
  width = "1920",
  full = "false",
  selector = "",
  height = "1080",
] = process.argv;

mkdirSync(dirname(out), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: Number(width), height: Number(height) },
  deviceScaleFactor: 1,
  // Screenshots must show the animated end state, not the reduced-motion one.
  reducedMotion: "no-preference",
});

await page.goto(`http://localhost:3000${route}`, { waitUntil: "networkidle" });

if (selector) {
  // Scroll-triggered sections only animate once they enter the viewport.
  await page.locator(selector).scrollIntoViewIfNeeded();
}

// Let entrance animations settle.
await page.waitForTimeout(2800);

// Anything outside the viewport has reveals that legitimately have not fired
// yet — that applies to a tall section and to a full-page capture alike. For a
// design comparison we want the settled state, so pin every reveal to its end.
await page.addStyleTag({
  content:
    "[data-reveal]{opacity:1!important;transform:none!important}" +
    "[data-reveal] *{opacity:1!important;transform:none!important}",
});
await page.waitForTimeout(300);

if (selector) {
  await page.locator(selector).screenshot({ path: out });
} else {
  await page.screenshot({ path: out, fullPage: full === "true" });
}
await browser.close();
console.log(`saved ${out}`);
