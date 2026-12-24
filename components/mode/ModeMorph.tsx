"use client";

import { useEffect, useRef } from "react";
import { MODE_MORPH_EVENT } from "@/lib/mode-store";

/**
 * Pixel-noise wipe between Generator and Discriminator (~650ms).
 * The mode store dispatches MODE_MORPH_EVENT, this overlay covers the
 * screen with resolving pixel columns, the store swaps the mode
 * mid-wipe (300ms), then the pixels dissolve to reveal the new mode.
 * Purely decorative: aria-hidden, pointer-events none, no layout.
 */
export default function ModeMorph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;

    const onMorph = (e: Event) => {
      const target = (e as CustomEvent<{ mode: string }>).detail?.mode;
      const toPaper = target === "discriminator";
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.display = "block";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cell = 26;
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      // Per-cell threshold: left columns resolve first, plus noise.
      const thresholds = new Float32Array(cols * rows);
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++)
          thresholds[y * cols + x] = (x / cols) * 0.55 + Math.random() * 0.45;

      const start = performance.now();
      const DURATION = 650;
      const frame = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        // Cover 0→0.45, hold, uncover 0.55→1.
        const cover = t < 0.45 ? t / 0.45 : t > 0.55 ? 1 - (t - 0.55) / 0.45 : 1;
        ctx.clearRect(0, 0, w, h);
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            if (thresholds[y * cols + x] > cover) continue;
            const n = Math.random();
            ctx.fillStyle = toPaper
              ? n > 0.88
                ? "#ff5a26"
                : n > 0.5
                  ? "#eae5d6"
                  : "#f2efe6"
              : n > 0.88
                ? "#c8f169"
                : n > 0.5
                  ? "#171812"
                  : "#10110e";
            ctx.fillRect(x * cell, y * cell, cell + 1, cell + 1);
          }
        }
        if (t < 1) raf = requestAnimationFrame(frame);
        else {
          canvas.style.display = "none";
          ctx.clearRect(0, 0, w, h);
        }
      };
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };

    window.addEventListener(MODE_MORPH_EVENT, onMorph);
    return () => {
      window.removeEventListener(MODE_MORPH_EVENT, onMorph);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] hidden h-full w-full"
    />
  );
}
