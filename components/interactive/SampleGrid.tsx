"use client";

import { useEffect, useRef } from "react";

/**
 * Canvas grid of generated digit samples (Epoch 00 hero).
 *
 * Each tile is a 5×7 pixel digit. Every pixel has a stable seeded
 * threshold: when Sample Clarity passes it, the pixel shows its true
 * value; below it, the pixel shows noise. Dragging the training
 * controls therefore dissolves digits into noise and back, smoothly
 * and reversibly — no animation loop, redraws only on clarity/mode
 * change (rAF-throttled), so reduced-motion visitors lose nothing.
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

const COLS = 8;
const ROWS = 4;
const TILE_DIGITS = Array.from({ length: COLS * ROWS }, (_, i) =>
  String((i * 7 + 3) % 10),
);

/** Deterministic pseudo-random in [0,1) from integer seeds. */
function seeded(a: number, b: number, c: number): number {
  let h = (a * 374761393 + b * 668265263 + c * 2246822519) >>> 0;
  h = (h ^ (h >> 13)) >>> 0;
  h = Math.imul(h, 1274126177) >>> 0;
  return ((h ^ (h >> 16)) >>> 0) / 4294967296;
}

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
        const accent = styles.getPropertyValue("--accent").trim();
        const muted = styles.getPropertyValue("--muted").trim();
        const surface = styles.getPropertyValue("--surface").trim();

        const gap = 8;
        const tileW = (width - gap * (COLS - 1)) / COLS;
        const tileH = (height - gap * (ROWS - 1)) / ROWS;
        const cell = Math.min(tileW / 7, tileH / 9);
        const c = clarityRef.current / 100;

        ctx.clearRect(0, 0, width, height);
        for (let t = 0; t < TILE_DIGITS.length; t++) {
          const col = t % COLS;
          const row = Math.floor(t / COLS);
          const ox = col * (tileW + gap);
          const oy = row * (tileH + gap);
          ctx.fillStyle = surface;
          ctx.fillRect(ox, oy, tileW, tileH);

          const pattern = DIGITS[TILE_DIGITS[t]];
          const px = ox + (tileW - cell * 5) / 2;
          const py = oy + (tileH - cell * 7) / 2;
          for (let y = 0; y < 7; y++) {
            for (let x = 0; x < 5; x++) {
              const truth = pattern[y][x] === "1";
              const threshold = seeded(t, x, y);
              const resolved = c > threshold;
              const noiseOn = seeded(t + 99, x, y) > 0.5;
              const on = resolved ? truth : noiseOn;
              if (!on) continue;
              // Resolved digit pixels take the accent; noise stays muted.
              ctx.fillStyle = resolved && truth ? accent : muted;
              ctx.globalAlpha = resolved ? 1 : 0.55;
              ctx.fillRect(px + x * cell, py + y * cell, cell - 1, cell - 1);
            }
          }
          ctx.globalAlpha = 1;
        }
      });
    };

    draw();
    const resize = new ResizeObserver(draw);
    resize.observe(canvas);
    // Redraw when the mode flips so colours follow the theme.
    const modeWatch = new MutationObserver(draw);
    modeWatch.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mode"],
    });
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      modeWatch.disconnect();
    };
  }, [clarity]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`Generated digit samples at ${clarity}% clarity — noise resolving into digits as training controls improve`}
      className="h-56 w-full sm:h-64"
    />
  );
}
