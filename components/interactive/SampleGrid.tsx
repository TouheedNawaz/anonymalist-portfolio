"use client";

import { useEffect, useRef } from "react";

/**
 * Simulated sample panel (hero, right column) — matches the agreed
 * Variant A prototype: a 4×3 grid mixing MNIST-style digits and
 * CelebA-style faces, emerging from noise left → right.
 *
 * Illustrative simulation, not Touheed's real model output (labelled
 * in the panel header). Each tile's effective clarity is offset by
 * column, so the left stays noisy while the right resolves — the
 * NOISE → SAMPLES gradient. Training controls move the whole
 * gradient live. Tiles drift at different depths with the cursor
 * (parallax, animation pick #3); touch gets a gentle auto-drift.
 * Reduced-motion: static panel, clarity still live.
 */

const DIGITS: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
};

const COLS = 4;
const ROWS = 3;

/** Prototype tile layout: CelebA faces among MNIST digits. */
const TILES: ({ kind: "digit"; digit: string } | { kind: "face"; shirt: string })[] = [
  { kind: "digit", digit: "3" },
  { kind: "digit", digit: "8" },
  { kind: "face", shirt: "#ff5a26" },
  { kind: "digit", digit: "3" },
  { kind: "digit", digit: "9" },
  { kind: "face", shirt: "#c8f169" },
  { kind: "digit", digit: "1" },
  { kind: "digit", digit: "4" },
  { kind: "face", shirt: "#ff5a26" },
  { kind: "digit", digit: "0" },
  { kind: "digit", digit: "6" },
  { kind: "face", shirt: "#c8f169" },
];

const SKIN = "#b07a56";
const HAIR = "#2a211b";

function seeded(a: number, b: number, c: number): number {
  let h = (a * 374761393 + b * 668265263 + c * 2246822519) >>> 0;
  h = (h ^ (h >> 13)) >>> 0;
  h = Math.imul(h, 1274126177);
  return ((h ^ (h >> 16)) >>> 0) / 4294967296;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export default function SampleGrid({ clarity }: { clarity: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const clarityRef = useRef(clarity);

  useEffect(() => {
    clarityRef.current = clarity;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let visible = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const draw = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        if (!width || !height) return;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const styles = getComputedStyle(document.documentElement);
        const accent = styles.getPropertyValue("--accent").trim() || "#c8f169";
        const ink = styles.getPropertyValue("--ink").trim() || "#f2efe6";
        const gap = 2;
        const tileW = (width - gap * (COLS - 1)) / COLS;
        const tileH = (height - gap * (ROWS - 1)) / ROWS;
        const c = clarityRef.current / 100;

        ctx.clearRect(0, 0, width, height);
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#0b0c09";
        ctx.fillRect(0, 0, width, height);

        for (let t = 0; t < TILES.length; t++) {
          const col = t % COLS;
          const row = Math.floor(t / COLS);
          const tile = TILES[t];
          const depth = tile.kind === "face" ? 11 : 4 + col * 1.6;
          const ox = col * (tileW + gap) + curX * depth;
          const oy = row * (tileH + gap) + curY * depth * 0.7;

          const local = clamp01(c + (col / (COLS - 1) - 0.5) * 0.55);
          const truthAlpha = clamp01((local - 0.15) / 0.7);
          const noiseAlpha = clamp01(1 - local * 1.15);

          ctx.globalAlpha = 1;
          ctx.fillStyle = "#0b0c09";
          ctx.fillRect(ox, oy, tileW, tileH);

          ctx.save();
          ctx.beginPath();
          ctx.rect(ox, oy, tileW, tileH);
          ctx.clip();

          if (truthAlpha > 0) {
            ctx.globalAlpha = truthAlpha;
            if (tile.kind === "digit") {
              const pattern = DIGITS[tile.digit];
              const cell = Math.min(tileW / 7, tileH / 9);
              const px = ox + (tileW - cell * 5) / 2;
              const py = oy + (tileH - cell * 7) / 2;
              ctx.fillStyle = ink;
              for (let y = 0; y < 7; y++) {
                for (let x = 0; x < 5; x++) {
                  if (pattern[y][x] !== "1") continue;
                  ctx.beginPath();
                  ctx.arc(
                    px + (x + 0.5) * cell,
                    py + (y + 0.5) * cell,
                    cell * 0.32,
                    0,
                    Math.PI * 2,
                  );
                  ctx.fill();
                }
              }
            } else {
              const cx = ox + tileW / 2;
              const headR = Math.min(tileW, tileH) * 0.26;
              const headY = oy + tileH * 0.42;
              ctx.fillStyle = tile.shirt;
              ctx.beginPath();
              ctx.ellipse(
                cx,
                oy + tileH * 1.02,
                tileW * 0.42,
                tileH * 0.34,
                0,
                Math.PI,
                0,
              );
              ctx.fill();
              ctx.fillStyle = SKIN;
              ctx.beginPath();
              ctx.arc(cx, headY, headR, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = HAIR;
              ctx.beginPath();
              ctx.arc(cx, headY - headR * 0.18, headR, Math.PI * 1.02, Math.PI * 1.98);
              ctx.fill();
            }
          }

          if (noiseAlpha > 0.02) {
            const step = 5;
            for (let ny = 0; ny < tileH / step; ny++) {
              for (let nx = 0; nx < tileW / step; nx++) {
                if (seeded(t, nx, ny) > noiseAlpha) continue;
                ctx.globalAlpha = 0.25 + seeded(t + 99, nx, ny) * 0.75;
                ctx.fillStyle = seeded(t + 7, nx, ny) > 0.85 ? accent : ink;
                const s = 1 + seeded(t + 31, nx, ny) * 1.8;
                ctx.fillRect(ox + nx * step + 1, oy + ny * step + 1, s, s);
              }
            }
          }

          ctx.restore();
          ctx.globalAlpha = 1;
        }
      });
    };

    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      targetX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      targetY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };
    let loop = 0;
    const tick = (now: number) => {
      if (coarse && visible) {
        targetX = Math.sin(now / 2600) * 0.55;
        targetY = Math.cos(now / 3400) * 0.4;
      }
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;
      if (visible) draw();
      loop = requestAnimationFrame(tick);
    };
    if (!reduced) {
      if (!coarse) {
        canvas.addEventListener("pointermove", onPointer);
        canvas.addEventListener("pointerleave", onLeave);
      }
      loop = requestAnimationFrame(tick);
    }
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    draw();
    const resize = new ResizeObserver(draw);
    resize.observe(canvas);
    const modeWatch = new MutationObserver(draw);
    modeWatch.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mode"],
    });
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(loop);
      canvas.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("pointerleave", onLeave);
      io.disconnect();
      resize.disconnect();
      modeWatch.disconnect();
    };
  }, [clarity]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`Simulated GAN samples at ${clarity}% clarity — MNIST digits and CelebA faces emerging from noise, left to right`}
      /* Fluid height: scales with viewport height on desktop so the
         panel + controls below it fit one screen (capped on tall
         displays, floored so tiles stay readable). */
      className="h-52 w-full sm:h-60 lg:h-[clamp(12rem,27vh,19rem)]"
    />
  );
}
