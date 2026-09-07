// Dev-only visual check harness.
//   node scripts/shot.mjs <path> <out.png> [width] [fullPage]
// Renders the running dev server at a given viewport so section output can be
// compared against the Figma frames.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

const [, , route = "/", out = "shots/page.png", width = "1920", full = "false"] =
  process.argv;

mkdirSync(dirname(out), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: Number(width), height: 1080 },
  deviceScaleFactor: 1,
  // Screenshots must show the animated end state, not the reduced-motion one.
  reducedMotion: "no-preference",
});

await page.goto(`http://localhost:3000${route}`, { waitUntil: "networkidle" });
// Let entrance animations settle.
await page.waitForTimeout(2600);

await page.screenshot({ path: out, fullPage: full === "true" });
await browser.close();
console.log(`saved ${out}`);
