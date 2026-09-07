// One-off: Figma exported the wordmark with the canvas colour baked in.
// The glyph is a single flat orange over a known flat background, so the true
// alpha is recoverable per pixel: px = a·FG + (1-a)·BG  =>  a = (BG-px)/(BG-FG).
// The blue channel has the widest separation (247 → 9), so it drives alpha.
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const SRC = "http://localhost:3000/icons/logo-sojib.png";
const OUT = "public/icons/logo-sojib.png";
const FG = [225, 99, 9]; // #e16309
const BG = [247, 247, 247];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("http://localhost:3000/");

const dataUrl = await page.evaluate(
  async ({ src, fg, bg }) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    await img.decode();

    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);

    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = frame.data;
    const span = bg[2] - fg[2];

    for (let i = 0; i < d.length; i += 4) {
      const a = Math.min(1, Math.max(0, (bg[2] - d[i + 2]) / span));
      d[i] = fg[0];
      d[i + 1] = fg[1];
      d[i + 2] = fg[2];
      d[i + 3] = Math.round(a * 255);
    }

    ctx.putImageData(frame, 0, 0);
    return canvas.toDataURL("image/png");
  },
  { src: SRC, fg: FG, bg: BG },
);

writeFileSync(OUT, Buffer.from(dataUrl.split(",")[1], "base64"));
await browser.close();
console.log(`keyed ${OUT}`);
