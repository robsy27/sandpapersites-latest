/**
 * The site's sounds, made in the browser rather than loaded as files.
 *
 * Every sound here is synthesised with the Web Audio API: short shaped
 * bursts of noise and tone. That means there is no licence to worry about,
 * nothing to download, and each one can be tuned in code.
 *
 * Sound is off until the visitor turns it on (browsers block audio before
 * a click anyway, and unexpected sound puts people off). The choice is
 * remembered on their device.
 *
 *   tick   — the pointer arriving on a link or button
 *   click  — pressing one
 *   open   — the menu opening (an airy rise)
 *   close  — the menu closing (the same, falling)
 *   sand   — the cursor sanding the hero photograph, louder the faster
 *            it moves
 *   whoosh — the page-change panel sweeping over
 *   digit  — a price digit rolling past (very short, very quiet)
 *   note   — a soft mallet note at a step of a pentatonic scale: the menu
 *            links going down, and each question in the contact form
 *   chime  — the contact form sent
 *   frame  — a gallery photograph sliding past the middle of the screen
 *   error  — a low, gentle tone when an answer needs fixing
 */

export type SoundName = "tick" | "click" | "open" | "close" | "whoosh" | "digit" | "chime" | "frame" | "error";

const STORAGE_KEY = "sps-sound";
export const SOUND_EVENT = "sps:sound-change";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noise: AudioBuffer | null = null;
let enabled = false;

/* Sanding is a continuous sound whose level follows the pointer. */
let sandGain: GainNode | null = null;
let sandSource: AudioBufferSourceNode | null = null;
let sandTimer = 0;

function ensure() {
  if (ctx) return ctx;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx = new Ctor();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);

  /* One second of white noise, reused by every noise-based sound. */
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return ctx;
}

export function soundEnabled() {
  return enabled;
}

export function loadSoundPreference() {
  try {
    enabled = localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    enabled = false;
  }
  return enabled;
}

export function setSoundEnabled(on: boolean) {
  enabled = on;
  try {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {
    /* Storage blocked: the choice lasts for this page only. */
  }
  if (on) {
    const c = ensure();
    void c?.resume();
    play("click");
  } else {
    stopSand();
  }
  window.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: on }));
}

function noiseBurst(
  c: AudioContext,
  { duration, type, from, to, q, peak }: { duration: number; type: BiquadFilterType; from: number; to: number; q: number; peak: number },
) {
  const src = c.createBufferSource();
  src.buffer = noise;
  const filter = c.createBiquadFilter();
  filter.type = type;
  filter.Q.value = q;
  const t = c.currentTime;
  filter.frequency.setValueAtTime(from, t);
  filter.frequency.exponentialRampToValueAtTime(to, t + duration);
  const gain = c.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(peak, t + Math.min(0.04, duration * 0.3));
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  src.connect(filter).connect(gain).connect(master!);
  src.start(t, Math.random() * 0.5);
  src.stop(t + duration + 0.02);
}

function tone(c: AudioContext, { from, to, duration, peak }: { from: number; to: number; duration: number; peak: number }) {
  const osc = c.createOscillator();
  osc.type = "sine";
  const t = c.currentTime;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + duration);
  const gain = c.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(peak, t + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  osc.connect(gain).connect(master!);
  osc.start(t);
  osc.stop(t + duration + 0.02);
}

export function play(name: SoundName) {
  if (!enabled) return;
  const c = ensure();
  if (!c || !master) return;
  if (c.state === "suspended") void c.resume();

  switch (name) {
    case "tick":
      noiseBurst(c, { duration: 0.035, type: "highpass", from: 5200, to: 7000, q: 0.7, peak: 0.08 });
      break;
    case "click":
      tone(c, { from: 620, to: 300, duration: 0.09, peak: 0.16 });
      noiseBurst(c, { duration: 0.03, type: "bandpass", from: 3000, to: 2000, q: 1.2, peak: 0.06 });
      break;
    case "open":
      noiseBurst(c, { duration: 0.55, type: "bandpass", from: 400, to: 2600, q: 1.4, peak: 0.12 });
      tone(c, { from: 220, to: 330, duration: 0.5, peak: 0.04 });
      break;
    case "close":
      noiseBurst(c, { duration: 0.45, type: "bandpass", from: 2400, to: 380, q: 1.4, peak: 0.1 });
      break;
    case "whoosh":
      noiseBurst(c, { duration: 0.7, type: "lowpass", from: 300, to: 3800, q: 0.9, peak: 0.13 });
      break;
    case "digit":
      noiseBurst(c, { duration: 0.018, type: "highpass", from: 6500, to: 8000, q: 0.8, peak: 0.035 });
      break;
    case "chime":
      /* A major triad, rolled upwards: a small "done". */
      [523.25, 659.25, 783.99].forEach((f, i) =>
        window.setTimeout(() => mallet(c, f, 0.9, 0.09), i * 90),
      );
      break;
    case "frame":
      noiseBurst(c, { duration: 0.05, type: "bandpass", from: 1800, to: 1200, q: 3, peak: 0.07 });
      tone(c, { from: 180, to: 120, duration: 0.06, peak: 0.05 });
      break;
    case "error":
      tone(c, { from: 196, to: 174, duration: 0.28, peak: 0.12 });
      break;
  }
}

/* A soft mallet: a sine with a quick attack and a long fall, plus a
   quieter octave above for a touch of brightness. */
function mallet(c: AudioContext, freq: number, duration: number, peak: number) {
  tone(c, { from: freq, to: freq * 0.998, duration, peak });
  tone(c, { from: freq * 2, to: freq * 2, duration: duration * 0.4, peak: peak * 0.25 });
}

/* C major pentatonic from C5: no two neighbours clash, so any run of
   notes sounds intended. */
const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

/** A note at `step` of the scale (0 is the lowest). */
export function note(step: number) {
  if (!enabled) return;
  const c = ensure();
  if (!c || !master) return;
  if (c.state === "suspended") void c.resume();
  mallet(c, SCALE[Math.max(0, Math.min(SCALE.length - 1, step))], 0.55, 0.07);
}

/** Called as the cursor sands: `speed` in pixels per event, roughly. */
export function sand(speed: number) {
  if (!enabled) return;
  const c = ensure();
  if (!c || !master || !noise) return;
  if (!sandSource) {
    sandSource = c.createBufferSource();
    sandSource.buffer = noise;
    sandSource.loop = true;
    const band = c.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 3200;
    band.Q.value = 0.6;
    sandGain = c.createGain();
    sandGain.gain.value = 0.0001;
    sandSource.connect(band).connect(sandGain).connect(master);
    sandSource.start();
  }
  const level = Math.min(0.09, 0.004 + speed * 0.0016);
  sandGain!.gain.setTargetAtTime(level, c.currentTime, 0.03);
  window.clearTimeout(sandTimer);
  sandTimer = window.setTimeout(() => sandGain?.gain.setTargetAtTime(0.0001, c.currentTime, 0.08), 90);
}

function stopSand() {
  if (sandSource) {
    try {
      sandSource.stop();
    } catch {
      /* already stopped */
    }
  }
  sandSource = null;
  sandGain = null;
}
