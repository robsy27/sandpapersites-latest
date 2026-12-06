"use client";

import manifest from "./image-manifest.json";

type Entry = { s: string; h: string; w: number[] };

/**
 * Serves photographs from the pre-sized WebP copies made by
 * scripts/optimise-images.mjs, instead of resizing them on the server.
 *
 * For the width the browser asks for it picks the smallest copy that is at
 * least that wide (or the largest there is). An image not in the manifest
 * is served as it is, so a new photograph still works before the script
 * has been run; it just is not optimised until it has.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const entry = (manifest as Record<string, Entry>)[src];
  if (!entry) return src;
  const w = entry.w.find((x) => x >= width) ?? entry.w[entry.w.length - 1];
  return `/_img/${entry.s}-${entry.h}-${w}.webp`;
}
