#!/usr/bin/env node
/**
 * Resizes every photograph the site serves, once, ahead of time.
 *
 *     node scripts/optimise-images.mjs
 *
 * Why: Next.js normally resizes images on the server the first time each
 * size is asked for. On Hostinger that took over a second per image, the
 * CDN did not cache the result, and every deploy threw the resized copies
 * away, so photos were slow to appear as you scrolled. Doing it here
 * instead means every size of every photo is a plain static file the CDN
 * can cache for a year.
 *
 * For each image in public/images it writes WebP copies at the widths the
 * site's layouts ask for (never wider than the original) into public/_img/,
 * named with a short hash of the original's content, and records them in
 * src/lib/image-manifest.json, which the image loader reads. Because the
 * name changes whenever the photograph does, a long cache can never serve
 * an old picture.
 *
 * Run it after adding or changing any image in public/images, then commit
 * public/_img and the manifest. Stale copies are deleted.
 */
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, relative, extname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SRC = join(ROOT, "public", "images");
const OUT = join(ROOT, "public", "_img");
const MANIFEST = join(ROOT, "src", "lib", "image-manifest.json");

/* Must match deviceSizes and imageSizes in next.config.ts. */
const WIDTHS = [256, 384, 640, 828, 1200, 1920];
const QUALITY = 74;
/* Part of every file name, so changing the settings above renames every
   file and no browser can keep showing a copy made the old way. */
const SETTINGS = `webp-q${QUALITY}-${WIDTHS.join(".")}`;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (/\.(jpe?g|png)$/i.test(entry.name)) yield path;
  }
}

await mkdir(OUT, { recursive: true });
const manifest = {};
const keep = new Set();
let before = 0;
let after = 0;

for await (const file of walk(SRC)) {
  const buffer = await readFile(file);
  const hash = createHash("sha1").update(buffer).update(SETTINGS).digest("hex").slice(0, 8);
  const key = "/" + relative(join(ROOT, "public"), file).split("\\").join("/");
  const slug = key.replace(/^\/images\//, "").replace(extname(key), "").replace(/[^a-zA-Z0-9]+/g, "-");
  const { width } = await sharp(buffer).metadata();
  const top = Math.min(width, WIDTHS[WIDTHS.length - 1]);
  const widths = [...WIDTHS.filter((w) => w < top), top];

  for (const w of widths) {
    const name = `${slug}-${hash}-${w}.webp`;
    keep.add(name);
    const out = await sharp(buffer).resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 6 }).toBuffer();
    await writeFile(join(OUT, name), out);
    if (w === top) {
      before += buffer.length;
      after += out.length;
    }
  }
  manifest[key] = { s: slug, h: hash, w: widths };
}

for (const name of await readdir(OUT)) if (!keep.has(name)) await rm(join(OUT, name));
await writeFile(MANIFEST, JSON.stringify(manifest, null, 0) + "\n");

console.log(`${Object.keys(manifest).length} images, ${keep.size} files`);
console.log(`largest sizes: ${Math.round(before / 1024)}KB of originals -> ${Math.round(after / 1024)}KB WebP`);
