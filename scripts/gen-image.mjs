#!/usr/bin/env node
/**
 * Make or edit a picture with Google's Nano Banana (Gemini image model).
 *
 *   node scripts/gen-image.mjs "<prompt>" out.png [--in photo.jpg ...] [--ar 16:9] [--size 2K] [--model gemini-3-pro-image]
 *
 * --in can be given more than once: the pictures are sent with the prompt,
 * for edits ("remove the clock") or as style references.
 *
 * The key is read from GEMINI_API_KEY in .env.local, which git ignores, so
 * it never leaves this Mac. Results go wherever you say; keep drafts in
 * incoming/generated/ (also ignored) and only copy the ones you approve
 * into public/images/.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function loadKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  const file = path.join(root, ".env.local");
  if (!existsSync(file)) throw new Error("No .env.local with GEMINI_API_KEY");
  const line = (await readFile(file, "utf8")).split("\n").find((l) => l.startsWith("GEMINI_API_KEY="));
  const key = line?.slice("GEMINI_API_KEY=".length).trim();
  if (!key) throw new Error("GEMINI_API_KEY is empty in .env.local");
  return key;
}

const args = process.argv.slice(2);
const prompt = args.shift();
const out = args.shift();
if (!prompt || !out) {
  console.error('usage: gen-image.mjs "<prompt>" out.png [--in a.jpg] [--ar 16:9] [--size 2K] [--model id]');
  process.exit(1);
}
const inputs = [];
let aspectRatio;
let imageSize = "2K";
let model = "gemini-3-pro-image";
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--in") inputs.push(args[++i]);
  else if (a === "--ar") aspectRatio = args[++i];
  else if (a === "--size") imageSize = args[++i];
  else if (a === "--model") model = args[++i];
}

const mime = (f) => (/\.png$/i.test(f) ? "image/png" : /\.webp$/i.test(f) ? "image/webp" : "image/jpeg");
const parts = [{ text: prompt }];
for (const f of inputs) {
  parts.push({ inline_data: { mime_type: mime(f), data: (await readFile(f)).toString("base64") } });
}

const body = {
  contents: [{ role: "user", parts }],
  generationConfig: {
    responseModalities: ["IMAGE"],
    imageConfig: { ...(aspectRatio ? { aspectRatio } : {}), imageSize },
  },
};

const key = await loadKey();
const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
  method: "POST",
  headers: { "content-type": "application/json", "x-goog-api-key": key },
  body: JSON.stringify(body),
});
const json = await res.json();
if (!res.ok) {
  console.error("Error", res.status, json.error?.message ?? JSON.stringify(json).slice(0, 500));
  process.exit(1);
}
const img = json.candidates?.[0]?.content?.parts?.find((p) => p.inlineData || p.inline_data);
if (!img) {
  console.error("No image returned:", JSON.stringify(json.candidates?.[0] ?? json).slice(0, 800));
  process.exit(1);
}
const data = (img.inlineData ?? img.inline_data).data;
await mkdir(path.dirname(path.resolve(out)), { recursive: true });
await writeFile(out, Buffer.from(data, "base64"));
console.log("saved", out, json.usageMetadata ? `(${json.usageMetadata.totalTokenCount} tokens)` : "");
