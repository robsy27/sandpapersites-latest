import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { plans } from "@/content/pricing";

/**
 * A share card (the picture WhatsApp, Facebook, LinkedIn and iMessage show
 * when a link is pasted) in the same look as the site-wide one in
 * app/opengraph-image.tsx: ink background, Space Grotesk headline, a
 * hairline, spaced capitals and the teal accent.
 *
 * Used by the town and county pages and the guides. Those pages set their
 * own Open Graph title and description, and in Next.js that replaces the
 * whole inherited Open Graph block, picture included, so without a card of
 * their own they were shared with no image at all.
 *
 * The price line is read from content/pricing.ts, the only place prices
 * live.
 */
export const ogSize = { width: 1200, height: 630 };

export async function brandCard({
  eyebrow,
  title,
  corner = "Whitchurch, Shropshire",
}: {
  /** Small spaced capitals above the headline. */
  eyebrow: string;
  /** The headline. Wraps on its own; keep it under about 70 characters. */
  title: string;
  /** Top-right label. */
  corner?: string;
}) {
  /* The brand faces. If the font files cannot be read (a server that
     runs from another folder), the card is still drawn, in the default
     face, rather than failing and leaving the link with no picture. */
  const dir = join(process.cwd(), "src/app/og-fonts");
  const fonts = await Promise.all([
    readFile(join(dir, "spacegrotesk-700.ttf")),
    readFile(join(dir, "inter-400.ttf")),
  ])
    .then(([grotesk, inter]) => [
      { name: "Space Grotesk", data: grotesk, weight: 700 as const, style: "normal" as const },
      { name: "Inter", data: inter, weight: 400 as const, style: "normal" as const },
    ])
    .catch(() => undefined);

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
            {corner}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 28 }}>
            <div style={{ width: 56, height: 2, background: teal, display: "flex" }} />
            <div style={{ fontSize: 18, color: teal, letterSpacing: 5, textTransform: "uppercase" }}>
              {eyebrow}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 1000,
              fontSize: 64,
              lineHeight: 1.06,
              color: bone,
              fontFamily: "Space Grotesk",
              letterSpacing: -2,
            }}
          >
            {title}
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
    { ...ogSize, ...(fonts ? { fonts } : {}) },
  );
}
