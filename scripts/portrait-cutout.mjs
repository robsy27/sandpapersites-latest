#!/usr/bin/env node
/**
 * Tom's portrait for the home page, cut out of a photograph taken at a
 * wedding, with only Tom in it.
 *
 *   node scripts/portrait-cutout.mjs
 *
 * The source (incoming/tom/source.jpg, not committed) has a friend standing
 * beside Tom. The Mac's own people detection (scripts/lift-person.swift)
 * picks out Tom alone; the friend's buttonhole flower, which sits against
 * Tom's shoulder and so comes along with the cut, is then removed by hand
 * below, and the edge is pulled in slightly so no grass or jacket from
 * behind shows round it.
 *
 * Writes public/images/tom-portrait.png (head to above the knee, on a
 * transparent background). Run `node scripts/optimise-images.mjs` after.
 */
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(root, "incoming/tom/source.jpg");
const MASK = path.join(root, "incoming/tom/mask.png");
const OUT = path.join(root, "public/images/tom-portrait.png");

/* Tom is the person on the right; this point is on his shirt. */
execFileSync("swift", [path.join(root, "scripts/lift-person.swift"), SRC, MASK, "760", "560"], { stdio: "inherit" });

const { data: rgb, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const m = await sharp(MASK).resize(W, H).raw().toBuffer({ resolveWithObject: true });
const alpha = Buffer.alloc(W * H);
for (let i = 0; i < W * H; i++) alpha[i] = m.data[i * m.info.channels];

/* The friend's buttonhole and lapel, where they touch Tom's shoulder: clear
   everything left of the line where Tom's jacket meets his friend's. */
for (let y = 560; y < 860; y++) {
  const edge = y < 660 ? 688 : 688 - (y - 660) * 0.24;
  for (let x = 0; x < edge; x++) alpha[y * W + x] = 0;
}

/* Only keep what the mask is sure of (that drops the faint smear where the
   two jackets touch), pull the edge in a few pixels so no grass or lawn
   rims the outline, then soften it just enough not to look cut with
   scissors. */
for (let i = 0; i < W * H; i++) alpha[i] = alpha[i] > 200 ? 255 : 0;

/* The mask runs a few pixels wide of Tom, picking up the lawn and leaves
   behind him. Near the outline, drop anything that is green rather than
   navy (the suit), red (skin) or yellow (hair). Repeated, so it eats into
   a rim several pixels deep but never reaches far inside. */
for (let pass = 0; pass < 10; pass++) {
  const next = Buffer.from(alpha);
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      if (!alpha[i]) continue;
      const edge = !alpha[i - 1] || !alpha[i + 1] || !alpha[i - W] || !alpha[i + W];
      if (!edge) continue;
      const r = rgb[i * 3], g = rgb[i * 3 + 1], b = rgb[i * 3 + 2];
      if (g > r * 1.02 && g > b * 1.04) next[i] = 0;
    }
  }
  alpha.set(next);
}
/* Keep only the shape joined to Tom: drops any stray specks of the
   friend's jacket left beside him. */
{
  const keep = new Uint8Array(W * H);
  const stack = [560 * W + 760];
  while (stack.length) {
    const i = stack.pop();
    if (keep[i] || !alpha[i]) continue;
    keep[i] = 1;
    const x = i % W;
    if (x > 0) stack.push(i - 1);
    if (x < W - 1) stack.push(i + 1);
    if (i >= W) stack.push(i - W);
    if (i < W * (H - 1)) stack.push(i + W);
  }
  for (let i = 0; i < W * H; i++) if (!keep[i]) alpha[i] = 0;
}
const pulled = await sharp(alpha, { raw: { width: W, height: H, channels: 1 } })
  .erode(2)
  .raw()
  .toBuffer({ resolveWithObject: true });
const hard = Buffer.alloc(W * H);
for (let i = 0; i < W * H; i++) hard[i] = pulled.data[i * pulled.info.channels];
const softened = await sharp(hard, { raw: { width: W, height: H, channels: 1 } })
  .blur(0.9)
  .raw()
  .toBuffer({ resolveWithObject: true });
const a2 = Buffer.alloc(W * H);
for (let i = 0; i < W * H; i++) a2[i] = softened.data[i * softened.info.channels];

/* A light grade towards the site's cool palette, without changing skin
   much: a touch less saturation and a little less green from the lawn. */
const graded = await sharp(rgb, { raw: { width: W, height: H, channels: 3 } })
  .modulate({ saturation: 0.9 })
  .recomb([
    [1.0, 0.0, 0.0],
    [0.0, 0.96, 0.02],
    [0.0, 0.02, 1.02],
  ])
  .raw()
  .toBuffer();

/* The lawn behind lit the very edge of the jacket and hair green-white.
   Darken a thin band just inside the outline (the further in, the less),
   so the edge sinks into the site's navy rather than glowing round it. */
const inner = await sharp(a2, { raw: { width: W, height: H, channels: 1 } })
  .blur(5)
  .raw()
  .toBuffer({ resolveWithObject: true });
for (let i = 0; i < W * H; i++) {
  if (!a2[i]) continue;
  const k = Math.min(1, Math.max(0, (inner.data[i * inner.info.channels] - 110) / 120));
  const f = 0.35 + 0.65 * k;
  for (let c = 0; c < 3; c++) graded[i * 3 + c] = Math.round(graded[i * 3 + c] * f);
}

/* Head to just above the knee. */
const top = 360;
const bottom = 1420;
/* Two steps: sharp skips an extract in the same pipeline as joinChannel. */
const whole = await sharp(graded, { raw: { width: W, height: H, channels: 3 } })
  .joinChannel(a2, { raw: { width: W, height: H, channels: 1 } })
  .png()
  .toBuffer();
const cut = await sharp(whole)
  .extract({ left: 600, top, width: 470, height: bottom - top })
  .png()
  .toBuffer();
await sharp(cut).trim({ threshold: 1 }).png({ compressionLevel: 9 }).toFile(OUT);

const meta = await sharp(OUT).metadata();
console.log("wrote", path.relative(root, OUT), `${meta.width}x${meta.height}`);
