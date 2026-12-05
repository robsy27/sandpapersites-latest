"use client";

import { useEffect, useRef } from "react";
import { currentTier } from "@/lib/mode";

/**
 * A slowly flowing surface of navy light behind the whole site, drawn live
 * on the graphics card: layered noise, folded back on itself so it moves
 * like smoke rather than like a pattern.
 *
 * It also carries the section lighting. Any section marked data-light
 * ("teal" or "warm") tints the surface as it passes the middle of the
 * screen, and the tint fades back to the cool default as it leaves, so the
 * light seems to change as you move through the page.
 *
 * Desktop only (the `full` tier). It renders at a fraction of the screen's
 * resolution (it is all soft gradients, so nothing is lost), caps itself at
 * about 30 frames a second, and stops whenever the tab is hidden. If the
 * browser has no WebGL it simply draws nothing and the CSS light shows.
 */
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision mediump float;
uniform vec2 res;
uniform float t;
uniform vec3 tint;
uniform float tintAmt;
uniform vec2 mouse;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.02 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / res;
  vec2 p = uv * vec2(res.x / res.y, 1.0) * 1.6;
  float s = t * 0.035;
  vec2 q = vec2(fbm(p + s), fbm(p + vec2(5.2, 1.3) - s));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + s * 1.3), fbm(p + 3.0 * q + vec2(8.3, 2.8) - s));
  float n = fbm(p + 2.6 * r);

  vec3 ink = vec3(0.020, 0.043, 0.086);
  vec3 navy = vec3(0.070, 0.140, 0.270);
  vec3 col = mix(ink, navy, smoothstep(0.25, 0.95, n));
  col += tint * tintAmt * pow(smoothstep(0.45, 1.0, n), 2.0) * 0.55;

  /* A soft lift of light around the pointer. */
  float d = distance(uv, mouse);
  col += navy * 0.35 * smoothstep(0.45, 0.0, d);

  /* Vignette, so the edges fall away into the ink. */
  float v = smoothstep(1.25, 0.25, distance(uv, vec2(0.5)));
  gl_FragColor = vec4(col * (0.55 + 0.45 * v), 1.0);
}`;

const TINTS: Record<string, [number, number, number]> = {
  teal: [0.18, 0.83, 0.75],
  warm: [0.95, 0.72, 0.45],
  cool: [0.35, 0.5, 0.8],
};

export function FlowSurface() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (currentTier() !== "full") return;
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!canvas || !gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "res");
    const uT = gl.getUniformLocation(prog, "t");
    const uTint = gl.getUniformLocation(prog, "tint");
    const uAmt = gl.getUniformLocation(prog, "tintAmt");
    const uMouse = gl.getUniformLocation(prog, "mouse");

    const SCALE = 0.35;
    const resize = () => {
      canvas.width = Math.max(1, Math.round(window.innerWidth * SCALE));
      canvas.height = Math.max(1, Math.round(window.innerHeight * SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();

    /* Section lighting: the section nearest the middle of the screen sets
       the tint; the shader eases towards it. */
    const tint = [...TINTS.cool];
    let target = [...TINTS.cool];
    let amt = 0.4;
    let targetAmt = 0.4;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const kind = (entry.target as HTMLElement).dataset.light ?? "cool";
          target = [...(TINTS[kind] ?? TINTS.cool)];
          targetAmt = kind === "cool" ? 0.4 : 1;
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    const watch = () => document.querySelectorAll("main > section, main > div > section, footer").forEach((el) => observer.observe(el));
    watch();
    const mutations = new MutationObserver(watch);
    const main = document.querySelector("main");
    if (main) mutations.observe(main, { childList: true });

    let mx = 0.7;
    let my = 0.6;
    let tmx = mx;
    let tmy = my;
    const onMove = (e: PointerEvent) => {
      tmx = e.clientX / window.innerWidth;
      tmy = 1 - e.clientY / window.innerHeight;
    };

    let frame = 0;
    let last = 0;
    const start = performance.now();
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (now - last < 33) return;
      last = now;
      for (let i = 0; i < 3; i++) tint[i] += (target[i] - tint[i]) * 0.04;
      amt += (targetAmt - amt) * 0.04;
      mx += (tmx - mx) * 0.05;
      my += (tmy - my) * 0.05;
      gl.uniform1f(uT, (now - start) / 1000);
      gl.uniform3f(uTint, tint[0], tint[1], tint[2]);
      gl.uniform1f(uAmt, amt);
      gl.uniform2f(uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    frame = requestAnimationFrame(draw);

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 hidden size-full opacity-90 full:block" />;
}
