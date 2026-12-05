import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { plans } from "@/content/pricing";

/**
 * The picture shown when a link to the site is shared (WhatsApp, Facebook,
 * LinkedIn, iMessage), drawn in the redesign's look: ink background, the
 * headline in two weights, a hairline, spaced capitals and the teal accent.
 *
 * The price line is read from content/pricing.ts, the only place prices
 * live, so a price change can never leave a stale figure in shared links.
 */
export const alt = `${site.name}: affordable custom websites for small local businesses, built and looked after in Whitchurch, Shropshire`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  /* The brand faces, read from disk at build time (the image is generated
     once, when the site is built, not per visit). */
  const dir = join(process.cwd(), "src/app/og-fonts");
  const [grotesk, inter] = await Promise.all([
    readFile(join(dir, "spacegrotesk-700.ttf")),
    readFile(join(dir, "inter-400.ttf")),
  ]);

  const starter = plans[0];
    const bone = "#ece6da";
  const boneDim = "#b9b3a7";
  const teal = "#2dd4bf";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #10264a 0%, #050b16 48%, #050b16 70%, #0a3a3a 100%)",
          fontFamily: "Inter",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="52" height="52" viewBox="0 0 32 32" fill="none">
              <rect x="1" y="1" width="30" height="30" rx="9" stroke={teal} strokeWidth="1.75" opacity="0.5" />
              <path d="M7 20.5c3.4 0 4.6-3 6.6-6.2C15.2 11.7 17 9.5 20 9.5" stroke={teal} strokeWidth="2.25" strokeLinecap="round" />
              <path d="M12 22.5c3.6 0 5.2-2.4 7.2-4.6" stroke={teal} strokeWidth="2.25" strokeLinecap="round" opacity="0.55" />
              <circle cx="22.5" cy="10.5" r="2.25" fill={teal} />
            </svg>
            <div style={{ fontSize: 30, color: bone, fontFamily: "Space Grotesk", letterSpacing: 1, textTransform: "uppercase" }}>
              {site.name}
            </div>
          </div>
          <div style={{ fontSize: 18, color: boneDim, letterSpacing: 5, textTransform: "uppercase" }}>
            Whitchurch, Shropshire
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 28 }}>
            <div style={{ width: 56, height: 2, background: teal, display: "flex" }} />
            <div style={{ fontSize: 18, color: boneDim, letterSpacing: 5, textTransform: "uppercase" }}>
              Websites for local business
            </div>
          </div>
          <div style={{ fontSize: 70, lineHeight: 1.02, color: bone, fontFamily: "Space Grotesk", letterSpacing: -2.5 }}>
            The website your
          </div>
          <div style={{ fontSize: 70, lineHeight: 1.02, color: bone, fontFamily: "Space Grotesk", letterSpacing: -2.5 }}>
            business deserves,
          </div>
          <div style={{ fontSize: 70, lineHeight: 1.02, color: boneDim, fontFamily: "Space Grotesk", letterSpacing: -2.5 }}>
            without the agency
          </div>
          <div style={{ fontSize: 70, lineHeight: 1.02, color: teal, fontFamily: "Space Grotesk", letterSpacing: -2.5 }}>
            price tag.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(236,230,218,0.18)",
            paddingTop: 22,
            fontSize: 20,
            color: boneDim,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <div style={{ display: "flex" }}>Built · Hosted · Looked after</div>
          <div style={{ display: "flex", color: bone }}>
            From {starter?.initialFee} + {starter?.monthlyFee}/month
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: grotesk, weight: 700, style: "normal" },
        { name: "Inter", data: inter, weight: 400, style: "normal" },
      ],
    },
  );
}
