import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { C, DISPLAY, BODY } from "./theme";

/**
 * One scale unit, so every scene lays out from the same numbers in both
 * the 16:9 and the 9:16 cut. Sizes below are written for the wide frame;
 * the tall frame multiplies them, because 1080px of width wants larger
 * type than 1920px does — it is watched on a phone, at arm's length.
 */
export const useUnit = () => {
  const { width, height } = useVideoConfig();
  const tall = height > width;
  return { tall, u: tall ? 1.55 : 1, width, height };
};

/**
 * The music runs at 121.95 BPM, so a beat is 0.492s — just under 15
 * frames. Staggering entrances on 8-frame steps puts them near the
 * half-beat, which is what makes the type feel played rather than timed
 * with a stopwatch.
 */
export const STEP = 8;

/* ------------------------------------------------------------------ */
/* motion primitives                                                   */
/* ------------------------------------------------------------------ */

const useSpring = (delay: number, dur = 24, mass = 0.7) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: frame - delay,
    fps,
    config: { damping: 200, mass },
    durationInFrames: dur,
  });
};

/** Fade and rise. Kept for small items where a mask would be fussy. */
export const Rise: React.FC<{ delay?: number; children: React.ReactNode; distance?: number }> = ({
  delay = 0,
  children,
  distance = 24,
}) => {
  const s = useSpring(delay);
  return <div style={{ opacity: s, transform: `translateY(${(1 - s) * distance}px)` }}>{children}</div>;
};

/**
 * Text that rises out from behind a mask rather than fading in.
 *
 * This is the difference between type that looks typed on and type that
 * looks designed. The padding and matching negative margin stop
 * descenders being clipped by the mask's own edge.
 */
export const MaskUp: React.FC<{ delay?: number; children: React.ReactNode }> = ({
  delay = 0,
  children,
}) => {
  const s = useSpring(delay, 26, 0.8);
  return (
    <div style={{ overflow: "hidden", paddingBottom: "0.16em", marginBottom: "-0.16em" }}>
      <div style={{ transform: `translateY(${(1 - s) * 110}%)` }}>{children}</div>
    </div>
  );
};

/** A rule that wipes open. */
export const Wipe: React.FC<{ delay?: number; w: number; h: number; colour?: string }> = ({
  delay = 0,
  w,
  h,
  colour = C.teal,
}) => {
  const s = useSpring(delay, 26);
  return <div style={{ width: w * s, height: h, background: colour, borderRadius: h }} />;
};

/** A number that counts up into place. */
export const CountUp: React.FC<{ to: number; delay?: number; prefix?: string }> = ({
  to,
  delay = 0,
  prefix = "",
}) => {
  const s = useSpring(delay, 38, 1.3);
  return (
    <>
      {prefix}
      {Math.round(s * to)}
    </>
  );
};

/** A very slow push in, applied to every scene. */
export const Push: React.FC<{ children: React.ReactNode; from?: number; to?: number }> = ({
  children,
  from = 1,
  to = 1.05,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const scale = interpolate(frame, [0, durationInFrames], [from, to], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ transform: `scale(${scale})` }}>{children}</AbsoluteFill>;
};

/**
 * Film grain over everything.
 *
 * Flat gradients render perfectly smooth, and perfectly smooth is what
 * makes motion graphics look cheap — there is nothing for the eye to
 * hold. The website's own `.bg-grain` exists for the same reason; this
 * is the same fractal noise, inlined.
 */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.055 }) => (
  <AbsoluteFill
    style={{
      backgroundImage: GRAIN,
      backgroundRepeat: "repeat",
      opacity,
      mixBlendMode: "overlay",
    }}
  />
);

/* ------------------------------------------------------------------ */
/* brand furniture                                                     */
/* ------------------------------------------------------------------ */

export const Mark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <rect x="1" y="1" width="30" height="30" rx="9" stroke="#24a59b" strokeWidth="1.75" />
    <path
      d="M7 20.5c3.4 0 4.6-3 6.6-6.2C15.2 11.7 17 9.5 20 9.5"
      stroke={C.teal}
      strokeWidth="2.25"
      strokeLinecap="round"
    />
    <path d="M12 22.5c3.6 0 5.2-2.4 7.2-4.6" stroke="#1d807f" strokeWidth="2.25" strokeLinecap="round" />
    <circle cx="22.5" cy="10.5" r="2.25" fill={C.teal} />
  </svg>
);

/**
 * The mark, drawn rather than faded in: the border traces round, the two
 * sweeps draw along their own length, then the dot lands. Four seconds
 * of screen time that now belongs to the brand instead of being a logo
 * appearing.
 */
export const MarkDraw: React.FC<{ size: number }> = ({ size }) => {
  const a = useSpring(0, 30, 1.1);
  const b = useSpring(10, 26, 0.9);
  const c = useSpring(18, 24, 0.9);
  const d = useSpring(28, 20, 0.6);
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="9"
        stroke="#24a59b"
        strokeWidth="1.75"
        strokeDasharray={124}
        strokeDashoffset={124 * (1 - a)}
      />
      <path
        d="M7 20.5c3.4 0 4.6-3 6.6-6.2C15.2 11.7 17 9.5 20 9.5"
        stroke={C.teal}
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeDasharray={22}
        strokeDashoffset={22 * (1 - b)}
      />
      <path
        d="M12 22.5c3.6 0 5.2-2.4 7.2-4.6"
        stroke="#1d807f"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeDasharray={13}
        strokeDashoffset={13 * (1 - c)}
      />
      <circle cx="22.5" cy="10.5" r={2.25 * d} fill={C.teal} />
    </svg>
  );
};

/**
 * The mark at poster size, dropped to a watermark.
 *
 * It fills space that would otherwise be empty gradient, and it does it
 * with the one object that is unambiguously the brand — better than a
 * shape invented for the purpose.
 */
export const Watermark: React.FC<{
  size: number;
  opacity?: number;
  colour?: string;
  style?: React.CSSProperties;
}> = ({ size, opacity = 0.06, colour = C.teal, style }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <div style={{ position: "absolute", opacity, ...style }}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <rect x="1" y="1" width="30" height="30" rx="9" stroke={colour} strokeWidth="1.75" />
        <path
          d="M7 20.5c3.4 0 4.6-3 6.6-6.2C15.2 11.7 17 9.5 20 9.5"
          stroke={colour}
          strokeWidth="2.25"
          strokeLinecap="round"
        />
        <path d="M12 22.5c3.6 0 5.2-2.4 7.2-4.6" stroke={colour} strokeWidth="2.25" strokeLinecap="round" />
        <circle cx="22.5" cy="10.5" r="2.25" fill={colour} />
      </svg>
    </div>
  </AbsoluteFill>
);

type Tone = "navy" | "deep" | "cream" | "teal";

const GROUNDS: Record<Tone, string> = {
  navy: `linear-gradient(160deg, #0b1c34 0%, ${C.navyDeep} 100%)`,
  deep: `linear-gradient(145deg, ${C.navyDeep} 0%, ${C.navy} 52%, #0e2b41 100%)`,
  cream: "linear-gradient(160deg, #f7f5ef 0%, #e9e5d8 100%)",
  teal: "linear-gradient(160deg, #0f766e 0%, #0a554f 100%)",
};

export const Ground: React.FC<{ children: React.ReactNode; tone?: Tone }> = ({
  children,
  tone = "navy",
}) => (
  <AbsoluteFill style={{ background: GROUNDS[tone] }}>
    <AbsoluteFill
      style={{
        background:
          tone === "cream"
            ? "radial-gradient(circle at 78% 22%, rgba(15,118,110,0.10), transparent 60%)"
            : "radial-gradient(circle at 76% 24%, rgba(45,212,191,0.18), transparent 62%)",
      }}
    />
    <Push>{children}</Push>
    <Grain opacity={tone === "cream" ? 0.075 : 0.055} />
  </AbsoluteFill>
);

/** A quiet mark in the corner, so a mid-scroll viewer knows whose this is. */
export const Bug: React.FC<{ dark?: boolean }> = ({ dark }) => {
  const { u, tall } = useUnit();
  return (
    <AbsoluteFill
      style={{ justifyContent: "flex-end", alignItems: "flex-start", padding: (tall ? 56 : 64) * u }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 * u, opacity: dark ? 0.5 : 0.6 }}>
        <Mark size={30 * u} />
        <div
          style={{
            fontFamily: DISPLAY,
            fontWeight: 600,
            fontSize: 21 * u,
            letterSpacing: 1.5 * u,
            color: dark ? "#4a5568" : C.mist400,
          }}
        >
          sandpapersites.co.uk
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* type                                                                */
/* ------------------------------------------------------------------ */

const eyebrow = (u: number, colour: string = C.teal): React.CSSProperties => ({
  fontFamily: DISPLAY,
  fontWeight: 600,
  fontSize: 26 * u,
  letterSpacing: 5 * u,
  textTransform: "uppercase",
  color: colour,
});

const headline = (u: number, colour: string = C.white): React.CSSProperties => ({
  fontFamily: DISPLAY,
  fontWeight: 700,
  fontSize: 86 * u,
  lineHeight: 1.05,
  letterSpacing: -2 * u,
  color: colour,
  margin: 0,
});

const body = (u: number, colour: string = C.mist300): React.CSSProperties => ({
  fontFamily: BODY,
  fontWeight: 400,
  fontSize: 32 * u,
  lineHeight: 1.45,
  color: colour,
  margin: 0,
});

/* ------------------------------------------------------------------ */
/* 1 — the mark draws                                       2 bars     */
/* ------------------------------------------------------------------ */

export const SceneLogo: React.FC = () => {
  const { u, tall } = useUnit();
  return (
    <Ground tone="deep">
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80 * u }}>
        <MarkDraw size={120 * u} />
        <div style={{ height: 36 * u }} />
        <MaskUp delay={22}>
          <div
            style={{
              fontFamily: DISPLAY,
              fontWeight: 700,
              fontSize: (tall ? 56 : 66) * u,
              letterSpacing: -1.5 * u,
              color: C.white,
              whiteSpace: "nowrap",
            }}
          >
            Sandpaper Sites
          </div>
        </MaskUp>
        <div style={{ height: 20 * u }} />
        <MaskUp delay={30}>
          <div style={{ ...headline(u), fontSize: (tall ? 40 : 44) * u, textAlign: "center" }}>
            Custom websites for local business.
          </div>
        </MaskUp>
        <div style={{ height: 26 * u }} />
        <Rise delay={40}>
          <div style={{ ...eyebrow(u), textAlign: "center" }}>Build · Host · Edit</div>
        </Rise>
      </AbsoluteFill>
    </Ground>
  );
};

/* ------------------------------------------------------------------ */
/* 2 — the problem: split layout                            3 bars     */
/* ------------------------------------------------------------------ */

const problems = ["No website at all.", "A site nobody can change.", "A builder you run yourself."];

export const SceneProblem: React.FC = () => {
  const { u, tall } = useUnit();
  return (
    <Ground>
      <Bug />
      <AbsoluteFill
        style={{
          flexDirection: tall ? "column" : "row",
          alignItems: tall ? "flex-start" : "center",
          justifyContent: "center",
          gap: (tall ? 48 : 90) * u,
          padding: (tall ? 90 : 120) * u,
        }}
      >
        <div style={{ width: tall ? "100%" : 620 * u }}>
          <Rise>
            <div style={eyebrow(u)}>The problem</div>
          </Rise>
          <div style={{ height: 20 * u }} />
          <Wipe delay={STEP} w={110 * u} h={7 * u} />
          <div style={{ height: 30 * u }} />
          <MaskUp delay={STEP}>
            <h1 style={{ ...headline(u), fontSize: (tall ? 52 : 58) * u }}>
              Most local businesses are in one of three positions
            </h1>
          </MaskUp>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 20 * u,
            width: tall ? "100%" : undefined,
          }}
        >
          {problems.map((p, i) => (
            <MaskUp key={p} delay={STEP * (2 + i)}>
              <div
                style={{
                  background: "rgba(255,255,255,0.045)",
                  border: "1px solid rgba(45,212,191,0.22)",
                  borderRadius: 16 * u,
                  padding: `${22 * u}px ${28 * u}px`,
                  fontFamily: DISPLAY,
                  fontWeight: 600,
                  fontSize: (tall ? 36 : 40) * u,
                  color: C.white,
                }}
              >
                {p}
              </div>
            </MaskUp>
          ))}
          <div style={{ height: 6 * u }} />
          <Rise delay={STEP * 6}>
            <div
              style={{
                ...body(u, C.teal),
                fontFamily: DISPLAY,
                fontWeight: 600,
                fontSize: 30 * u,
              }}
            >
              All three send the question back to your phone.
            </div>
          </Rise>
        </div>
      </AbsoluteFill>
    </Ground>
  );
};

/* ------------------------------------------------------------------ */
/* 3–5 — build, host, edit: mirrored layouts           2 bars each     */
/* ------------------------------------------------------------------ */

const beats: [string, string][] = [
  ["Build", "A custom site designed around your trade — not a template with your logo on it."],
  ["Host", "Fast, secure hosting handled entirely by me. You never see a control panel."],
  ["Edit", "Email me the change, I quote the exact job, it goes live once you approve."],
];

export const SceneService: React.FC<{ index: number }> = ({ index }) => {
  const { u, tall } = useUnit();
  const [word, line] = beats[index];
  /* The middle beat mirrors, so three scenes in a row do not all sit in
     the same corner of the frame. */
  const right = index === 1;

  return (
    <Ground>
      <Bug />
      <AbsoluteFill
        style={{
          justifyContent: tall ? "flex-end" : "center",
          alignItems: right ? "flex-start" : "flex-end",
          padding: tall ? 40 * u : 0,
        }}
      >
        <div
          style={{
            fontFamily: DISPLAY,
            fontWeight: 700,
            fontSize: (tall ? 400 : 520) * u,
            lineHeight: 0.8,
            color: "rgba(45,212,191,0.07)",
            marginRight: right || tall ? 0 : 90 * u,
            marginLeft: right ? 90 * u : 0,
          }}
        >
          {`0${index + 1}`}
        </div>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: right ? "flex-end" : "flex-start",
          padding: (tall ? 90 : 120) * u,
        }}
      >
        <div
          style={{
            textAlign: right ? "right" : "left",
            display: "flex",
            flexDirection: "column",
            alignItems: right ? "flex-end" : "flex-start",
          }}
        >
          <Rise>
            <div style={eyebrow(u)}>What you get</div>
          </Rise>
          <div style={{ height: 20 * u }} />
          <Wipe delay={STEP} w={110 * u} h={7 * u} />
          <div style={{ height: 26 * u }} />
          <MaskUp delay={STEP}>
            <h1 style={{ ...headline(u), fontSize: (tall ? 118 : 138) * u }}>{word}</h1>
          </MaskUp>
          <div style={{ height: 26 * u }} />
          <MaskUp delay={STEP * 2}>
            <p style={{ ...body(u), maxWidth: (tall ? 640 : 760) * u }}>{line}</p>
          </MaskUp>
        </div>
      </AbsoluteFill>
    </Ground>
  );
};

/* ------------------------------------------------------------------ */
/* 6 — the proof, on cream: devices as the hero             4 bars     */
/* ------------------------------------------------------------------ */

export const SceneWork: React.FC = () => {
  const { u, tall } = useUnit();
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  /* The phone hangs 26% of its own width past the laptop's right edge, so
     the pair is wider than the laptop alone. In the 9:16 frame that put
     it past the margin and the phone was clipped by the canvas: laptop
     930 + overhang 74 against 863px of usable width. These numbers keep
     the whole group inside it. */
  const lapW = (tall ? 455 : 880) * u;
  /* The capture is cropped to 2880x1530: the live site shows a cookie
     banner across the foot of the viewport, and a consent dialog in a
     portfolio shot reads as carelessness. */
  const lapH = lapW * (1530 / 2880);
  const phoneW = (tall ? 155 : 245) * u;
  const phoneH = phoneW * 2.05;
  const imgW = phoneW - 12 * u;
  const imgH = (12000 * imgW) / 860;

  const y = interpolate(frame, [0, durationInFrames], [0, -(imgH - phoneH) * 0.3], {
    easing: Easing.inOut(Easing.ease),
    extrapolateRight: "clamp",
  });
  const lift = useSpring(4, 34, 1.1);

  return (
    <Ground tone="cream">
      <Watermark
        size={560 * u}
        opacity={0.07}
        colour={C.tealInk}
        style={{ left: -110 * u, top: -120 * u }}
      />
      <Bug dark />
      <AbsoluteFill
        style={{
          flexDirection: tall ? "column" : "row-reverse",
          alignItems: "center",
          justifyContent: "center",
          gap: (tall ? 46 : 70) * u,
          padding: (tall ? 70 : 110) * u,
        }}
      >
        {/* A laptop with the phone tucked against its corner — the
            shorthand for "this works on everything", without saying it. */}
        <div
          style={{
            position: "relative",
            width: lapW,
            height: lapH,
            flexShrink: 0,
            opacity: lift,
            transform: `translateY(${(1 - lift) * 28}px)`,
          }}
        >
          <div
            style={{
              width: lapW,
              height: lapH,
              borderRadius: 16 * u,
              border: `${9 * u}px solid ${C.navy}`,
              overflow: "hidden",
              background: C.navy,
              boxShadow: "0 40px 90px rgba(10,25,48,0.28)",
              boxSizing: "border-box",
            }}
          >
            <Img src={staticFile("danscafe-desktop.jpg")} style={{ width: "100%", display: "block" }} />
          </div>
          <div
            style={{
              position: "absolute",
              right: -phoneW * 0.26,
              bottom: -phoneH * 0.16,
              width: phoneW,
              height: phoneH,
              borderRadius: 26 * u,
              border: `${6 * u}px solid ${C.navy}`,
              background: C.navy,
              overflow: "hidden",
              boxShadow: "0 30px 60px rgba(10,25,48,0.35)",
              boxSizing: "border-box",
            }}
          >
            <div style={{ transform: `translateY(${y}px)` }}>
              <Img src={staticFile("danscafe-scroll.jpg")} style={{ width: imgW, display: "block" }} />
            </div>
          </div>
        </div>

        <div style={{ maxWidth: (tall ? 820 : 600) * u }}>
          <Rise>
            <div style={eyebrow(u, C.tealInk)}>Recent work</div>
          </Rise>
          <div style={{ height: 20 * u }} />
          <Wipe delay={STEP} w={110 * u} h={7 * u} colour={C.tealInk} />
          <div style={{ height: 26 * u }} />
          <MaskUp delay={STEP}>
            <h1 style={{ ...headline(u, C.navy), fontSize: (tall ? 56 : 60) * u }}>
              Dan’s Cafe, Whitchurch
            </h1>
          </MaskUp>
          <div style={{ height: 24 * u }} />
          <MaskUp delay={STEP * 2}>
            <p style={{ ...body(u, "#334155"), fontSize: 30 * u }}>
              Menu, opening hours and collection orders — on the page, and findable.
            </p>
          </MaskUp>
          <div style={{ height: 30 * u }} />
          <Rise delay={STEP * 5}>
            <p
              style={{
                ...body(u, C.navy),
                fontSize: 30 * u,
                borderLeft: `${4 * u}px solid ${C.tealInk}`,
                paddingLeft: 24 * u,
              }}
            >
              “Nothing was too much trouble.”
              <br />
              <span
                style={{ color: C.tealInk, fontSize: 25 * u, fontFamily: DISPLAY, fontWeight: 600 }}
              >
                Daniel Benson · Dan’s Cafe
              </span>
            </p>
          </Rise>
        </div>
      </AbsoluteFill>
    </Ground>
  );
};

/* ------------------------------------------------------------------ */
/* 7 — why me, on the accent: a grid                        3 bars     */
/* ------------------------------------------------------------------ */

const usps: [string, string][] = [
  ["One person", "start to finish"],
  ["A fixed price", "agreed before work starts"],
  ["Edits quoted", "never guessed"],
  ["No contract", "your domain stays yours"],
];

export const SceneUsp: React.FC = () => {
  const { u, tall } = useUnit();
  return (
    <Ground tone="teal">
      <Watermark
        size={720 * u}
        opacity={0.08}
        colour="#ffffff"
        style={{ right: -120 * u, bottom: -140 * u }}
      />
      <AbsoluteFill style={{ justifyContent: "center", padding: (tall ? 80 : 120) * u }}>
        <Rise>
          <div style={eyebrow(u, "#9df0e4")}>Why Sandpaper Sites</div>
        </Rise>
        <div style={{ height: 20 * u }} />
        <Wipe delay={STEP} w={130 * u} h={7 * u} colour="#9df0e4" />
        <div style={{ height: 40 * u }} />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: tall ? "1fr" : "1fr 1fr",
            gap: (tall ? 18 : 26) * u,
          }}
        >
          {usps.map(([big, small], i) => (
            <MaskUp key={big} delay={STEP * (1 + i)}>
              <div
                style={{
                  background: "#0b5e57",
                  border: "1px solid #1d8a80",
                  borderRadius: 18 * u,
                  padding: `${(tall ? 22 : 30) * u}px ${32 * u}px`,
                }}
              >
                <div
                  style={{
                    fontFamily: DISPLAY,
                    fontWeight: 700,
                    fontSize: (tall ? 42 : 46) * u,
                    color: C.white,
                    lineHeight: 1.1,
                  }}
                >
                  {big}
                </div>
                <div
                  style={{
                    ...body(u, "#bfeee6"),
                    fontSize: (tall ? 28 : 29) * u,
                    marginTop: 6 * u,
                  }}
                >
                  {small}
                </div>
              </div>
            </MaskUp>
          ))}
        </div>
      </AbsoluteFill>
    </Ground>
  );
};

/* ------------------------------------------------------------------ */
/* 8 — the price, counting up                               2 bars     */
/* ------------------------------------------------------------------ */

export const ScenePrice: React.FC = () => {
  const { u, tall } = useUnit();
  return (
    <Ground>
      <Watermark
        size={860 * u}
        opacity={0.05}
        style={{ right: tall ? -200 * u : -140 * u, top: -90 * u }}
      />
      <Bug />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 100 * u }}>
        <Rise>
          <div style={{ ...eyebrow(u), textAlign: "center" }}>What it costs</div>
        </Rise>
        <div style={{ height: 30 * u }} />
        <MaskUp delay={STEP}>
          <div style={{ ...headline(u), fontSize: (tall ? 140 : 165) * u, textAlign: "center" }}>
            From <CountUp to={495} delay={STEP} prefix="£" />
          </div>
        </MaskUp>
        <div style={{ height: 18 * u }} />
        <MaskUp delay={STEP * 2}>
          <div
            style={{
              fontFamily: DISPLAY,
              fontWeight: 600,
              fontSize: (tall ? 44 : 50) * u,
              color: C.teal,
              textAlign: "center",
            }}
          >
            then £<CountUp to={25} delay={STEP * 2} /> a month
          </div>
        </MaskUp>
        <div style={{ height: 40 * u }} />
        <Rise delay={STEP * 4}>
          <div style={{ ...body(u), fontSize: 30 * u, textAlign: "center", maxWidth: 1100 * u }}>
            No contract · Live in 2–3 weeks · Edits quoted before they happen
          </div>
        </Rise>
      </AbsoluteFill>
    </Ground>
  );
};

/* ------------------------------------------------------------------ */
/* 9 — the ask                                                         */
/* ------------------------------------------------------------------ */

export const SceneCta: React.FC = () => {
  const { u, tall } = useUnit();
  const qr = 300 * u;
  return (
    <Ground tone="deep">
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 90 * u }}>
        <Rise>
          <Mark size={80 * u} />
        </Rise>
        <div style={{ height: 26 * u }} />
        <MaskUp delay={STEP}>
          <div style={{ ...headline(u), fontSize: (tall ? 64 : 74) * u, textAlign: "center" }}>
            Let’s talk about yours.
          </div>
        </MaskUp>
        <div style={{ height: 42 * u }} />
        <Rise delay={STEP * 2}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              style={{
                width: qr,
                height: qr,
                background: C.white,
                borderRadius: 18 * u,
                padding: 12 * u,
                boxShadow: "0 24px 60px rgba(0,0,0,0.4)",
                boxSizing: "border-box",
              }}
            >
              <Img
                src={staticFile("wa-qr.png")}
                style={{ width: "100%", height: "100%", display: "block" }}
              />
            </div>
            <div style={{ height: 18 * u }} />
            <div
              style={{
                fontFamily: DISPLAY,
                fontWeight: 600,
                fontSize: 27 * u,
                letterSpacing: 2.5 * u,
                textTransform: "uppercase",
                color: C.teal,
                textAlign: "center",
              }}
            >
              Scan to message me
            </div>
          </div>
        </Rise>
        <div style={{ height: 38 * u }} />
        <MaskUp delay={STEP * 3}>
          <div
            style={{
              fontFamily: DISPLAY,
              fontWeight: 700,
              fontSize: (tall ? 42 : 46) * u,
              color: C.white,
              textAlign: "center",
            }}
          >
            sandpapersites.co.uk
          </div>
        </MaskUp>
        <div style={{ height: 14 * u }} />
        <Rise delay={STEP * 4}>
          <div style={{ ...body(u), fontSize: 30 * u, textAlign: "center" }}>
            07706 261 786 · Shropshire, Cheshire &amp; across the UK
          </div>
        </Rise>
      </AbsoluteFill>
    </Ground>
  );
};
