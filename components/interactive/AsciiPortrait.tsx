"use client";

import { useEffect, useRef, useState } from "react";
import { PORTRAIT_SRC } from "@/content/portrait";

/**
 * Epoch 06 portrait — Generator mode.
 * Coloured ASCII sampled from Touheed's approved portrait; the clear
 * image forms in a soft circle around the cursor / finger. Click or
 * keyboard-focus + Enter reveals the full portrait. No looping
 * scanline (Touheed explicitly disliked it). Idle breathing
 * (animation pick #7): a few glyphs shimmer/reshuffle each tick,
 * pausing offscreen; reduced-motion stays static.
 */

const RAMP = " .:-=+*#%@";

export default function AsciiPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLButtonElement>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = new Image();
    let raf = 0;
    let phase = 0;
    let visible = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (!w || !h || !img.complete || !img.naturalWidth) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const cols = 88;
        const cellW = w / cols;
        const cellH = cellW * 1.55; // monospace glyphs are taller than wide
        const rows = Math.ceil(h / cellH);

        const sample = document.createElement("canvas");
        sample.width = cols;
        sample.height = rows;
        const sctx = sample.getContext("2d", { willReadFrequently: true });
        if (!sctx) return;
        sctx.drawImage(img, 0, 0, cols, rows);
        const px = sctx.getImageData(0, 0, cols, rows).data;

        ctx.fillStyle = "#10110e";
        ctx.fillRect(0, 0, w, h);
        ctx.font = `${cellH * 0.92}px "IBM Plex Mono", monospace`;
        ctx.textBaseline = "top";

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const i = (y * cols + x) * 4;
            const r = px[i];
            const g = px[i + 1];
            const b = px[i + 2];
            const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
            // Gamma-lift so the black hoodie/specs read against charcoal.
            const lifted = Math.pow(lum, 0.34);
            let idx = Math.min(RAMP.length - 1, Math.floor(lifted * RAMP.length));
            if (phase > 0 && idx > 1 && (x * 31 + y * 17 + phase * 13) % 23 === 0) {
              idx = Math.max(1, Math.min(RAMP.length - 1, idx + (phase % 2 ? 1 : -1)));
            }
            const ch = RAMP[idx];
            if (ch === " ") continue;
            const boost = 1.9 + lifted * 1.9;
            ctx.fillStyle = `rgb(${Math.min(255, r * boost + 52)},${Math.min(255, g * boost + 52)},${Math.min(255, b * boost + 46)})`;
            ctx.fillText(ch, x * cellW, y * cellH);
          }
        }
      });
    };

    img.onload = draw;
    img.src = PORTRAIT_SRC;
    const resize = new ResizeObserver(draw);
    resize.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    const timer = reduced
      ? 0
      : window.setInterval(() => {
          if (!visible || document.hidden) return;
          phase++;
          draw();
        }, 160);
    return () => {
      cancelAnimationFrame(raf);
      if (timer) clearInterval(timer);
      io.disconnect();
      resize.disconnect();
    };
  }, []);

  function track(e: React.PointerEvent) {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPointer({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  const reveal = full || pointer !== null;
  const mask = full
    ? undefined
    : pointer
      ? `radial-gradient(circle 130px at ${pointer.x}px ${pointer.y}px, black 55%, transparent 100%)`
      : undefined;

  return (
    <figure>
      <button
        ref={frameRef}
        type="button"
        aria-pressed={full}
        aria-label={
          full
            ? "Portrait of Md. Touheed Nawaz, fully revealed. Activate to return to ASCII."
            : "ASCII portrait of Md. Touheed Nawaz. Move cursor or finger to reveal, activate to show the full portrait."
        }
        onClick={() => setFull((f) => !f)}
        onPointerMove={track}
        onPointerDown={track}
        onPointerLeave={() => setPointer(null)}
        className="relative block aspect-[720/768] w-full touch-pan-y overflow-hidden border border-line bg-[#10110e] text-left"
      >
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        {/* eslint-disable-next-line @next/next/no-img-element -- data-URI portrait, next/image adds nothing here */}
        <img
          src={PORTRAIT_SRC}
          alt=""
          aria-hidden
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-200"
          style={{
            opacity: reveal ? 1 : 0,
            WebkitMaskImage: mask,
            maskImage: mask,
          }}
        />
        <span className="absolute bottom-3 left-3 bg-bg/75 px-2 py-1 font-mono text-[0.65rem] tracking-[0.25em] text-accent uppercase">
          z → AnonyMalist
        </span>
        <span className="absolute right-3 bottom-3 bg-bg/75 px-2 py-1 font-mono text-[0.65rem] tracking-[0.25em] text-muted uppercase">
          {full ? "Click to re-encode" : "Hover / tap to decode"}
        </span>
      </button>
      <figcaption className="mt-2 font-mono text-label tracking-[0.2em] text-muted uppercase">
        Fig. 06 — Sample 06 / Touheed, decoded
      </figcaption>
    </figure>
  );
}
