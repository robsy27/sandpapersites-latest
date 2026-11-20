import { staticFile, continueRender, delayRender } from "remotion";

/**
 * Brand tokens, taken from src/app/globals.css in the website rather than
 * eyeballed, so the video, the site, the deck and the business card are
 * all the same colours.
 */
export const C = {
  navy: "#0a1930",
  navyDeep: "#060f1f",
  navyCard: "#13243f",
  navyLine: "#203050",
  cream: "#f3f1ea",
  teal: "#2dd4bf",
  tealInk: "#0f766e",
  white: "#ffffff",
  mist300: "#cbd5e1",
  mist400: "#94a3b8",
} as const;

export const DISPLAY = '"Space Grotesk", Helvetica, Arial, sans-serif';
export const BODY = '"Inter", Helvetica, Arial, sans-serif';

/**
 * The fonts ship with the project rather than being fetched from Google.
 * A render that reaches out to the network can produce a frame set where
 * the first few frames fall back to Helvetica and the rest do not — the
 * kind of fault you only notice after the encode.
 *
 * delayRender holds the first frame until the faces have actually
 * loaded, which is what makes that impossible.
 */
let loaded = false;

export const loadFonts = () => {
  if (loaded) return;
  loaded = true;

  const handle = delayRender("Loading Space Grotesk and Inter");

  const faces: [string, string, number][] = [
    ["Space Grotesk", "fonts/spacegrotesk-600.ttf", 600],
    ["Space Grotesk", "fonts/spacegrotesk-700.ttf", 700],
    ["Inter", "fonts/inter-400.ttf", 400],
    ["Inter", "fonts/inter-500.ttf", 500],
  ];

  Promise.all(
    faces.map(([family, path, weight]) => {
      const face = new FontFace(family, `url(${staticFile(path)})`, {
        weight: String(weight),
      });
      return face.load().then((f) => {
        document.fonts.add(f);
      });
    }),
  )
    .then(() => continueRender(handle))
    .catch(() => continueRender(handle));
};
