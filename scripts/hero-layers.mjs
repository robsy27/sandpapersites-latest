#!/usr/bin/env node
/**
 * Splits the home page photograph of the Whitchurch clock into two planes,
 * so the first screen has real depth: the sky at the back, and the town
 * (buildings, clock and paving) in front of it, each moving at its own
 * speed.
 *
 *   node scripts/hero-layers.mjs
 *
 * The cut between them comes from the Mac's own "lift subject from
 * background" (Apple's Vision framework, run by scripts/lift-mask.swift):
 * no AI image generation, nothing invented. It finds the buildings; the
 * sky is whatever lies above them in each column.
 *
 * Writes:
 *   public/images/graded/hero-town.png  the photograph with the sky made transparent
 *   public/images/graded/hero-sky.jpg   the sky, continued down behind the roofs
 *
 * The sky is only ever seen a few pixels below a roofline (the planes move
 * a little apart, not a lot), so it is continued with the real sky's own
 * colour and softened, rather than by painting in anything new.
 *
 * Run `node scripts/optimise-images.mjs` afterwards.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(root, "public/images/graded/hero-clock.jpg");
const OUT_TOWN = path.join(root, "public/images/graded/hero-town.png");
const OUT_SKY = path.join(root, "public/images/graded/hero-sky.jpg");

/* 1. The buildings, as a soft-edged mask, from the Mac. */
const maskFile = path.join(mkdtempSync(path.join(tmpdir(), "hero-")), "mask.png");
execFileSync("swift", [path.join(root, "scripts/lift-mask.swift"), SRC, maskFile], { stdio: "inherit" });

const { data: rgb, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const maskRaw = await sharp(maskFile).resize(W, H).raw().toBuffer({ resolveWithObject: true });
/* One value per pixel, whatever channel layout the mask was saved with. */
const mask = Buffer.alloc(W * H);
for (let i = 0; i < W * H; i++) mask[i] = maskRaw.data[i * maskRaw.info.channels];

/* 2. In each column the sky is the run from the top down to the first
      solid piece of building. Everything below that belongs to the town,
      including the paving the mask leaves out. The soft edge of the mask
      is kept as the soft edge of the cut. */
const alpha = Buffer.alloc(W * H);
const skyEnd = new Int32Array(W);
for (let x = 0; x < W; x++) {
  let y = 0;
  while (y < H && mask[y * W + x] < 128) y++;
  /* A column with no building found (an edge) takes its neighbour's line. */
  if (y > H * 0.6 && x > 0) y = skyEnd[x - 1];
  skyEnd[x] = y;
  /* Above the roof: sky (clear), with the mask's own feathering where it
     meets the roof. Below the first solid pixel: town (solid). */
  for (let yy = 0; yy < H; yy++) {
    const i = yy * W + x;
    alpha[i] = yy < y ? mask[i] : 255;
  }
}
/* Smooth the column-to-column steps along the roofline a touch. */
const soft = await sharp(alpha, { raw: { width: W, height: H, channels: 1 } }).blur(0.8).raw().toBuffer({ resolveWithObject: true });
/* sharp can hand a one-channel image back as three; keep one. */
const alphaSoft = Buffer.alloc(W * H);
for (let i = 0; i < W * H; i++) alphaSoft[i] = soft.data[i * soft.info.channels];

await sharp(rgb, { raw: { width: W, height: H, channels: 3 } })
  .joinChannel(alphaSoft, { raw: { width: W, height: H, channels: 1 } })
  .png({ compressionLevel: 9 })
  .toFile(OUT_TOWN);

/* 3. The sky plate: the real sky above each roofline, continued below it
      with that column's own sky colour (averaged from just above the roof,
      clear of the feathered edge), then softened so the join reads as more
      cloud rather than as a hard line. */
const sky = Buffer.from(rgb);
for (let x = 0; x < W; x++) {
  const top = Math.max(1, skyEnd[x] - 14);
  const from = Math.max(0, top - 50);
  const mean = [0, 0, 0];
  for (let y = from; y < top; y++) for (let c = 0; c < 3; c++) mean[c] += rgb[(y * W + x) * 3 + c];
  const n = Math.max(1, top - from);
  for (let y = top; y < H; y++) for (let c = 0; c < 3; c++) sky[(y * W + x) * 3 + c] = Math.round(mean[c] / n);
}
const blurred = await sharp(sky, { raw: { width: W, height: H, channels: 3 } }).blur(24).raw().toBuffer({ resolveWithObject: true });
/* Keep the real sky sharp well above the roofs; ease into the soft copy. */
for (let x = 0; x < W; x++) {
  const start = Math.max(0, skyEnd[x] - 70);
  for (let y = start; y < H; y++) {
    const t = Math.min(1, (y - start) / 50);
    for (let c = 0; c < 3; c++) {
      const i = (y * W + x) * 3 + c;
      sky[i] = Math.round(sky[i] * (1 - t) + blurred.data[(y * W + x) * blurred.info.channels + c] * t);
    }
  }
}
await sharp(sky, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 88, mozjpeg: true }).toFile(OUT_SKY);

console.log("wrote", path.relative(root, OUT_TOWN), "and", path.relative(root, OUT_SKY));
