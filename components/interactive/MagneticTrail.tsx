"use client";

import { useEffect, useRef } from "react";
import { useModeStore } from "@/lib/mode-store";

/**
 * Magnetic primary buttons + pixel cursor trail — Generator only.
 * Discriminator stays clean (recruiter mode = no toys), touch and
 * reduced-motion get nothing. Trail uses a pooled set of nodes and
 * WAAPI; magnetic pull is capped at 6px and resets on leave.
 * Buttons opt in with data-magnetic.
 */
const POOL = 22;

export default function MagneticTrail() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const layerRef = useRef<HTMLDivElement>(null);
  const active = hydrated && mode === "generator";

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const layer = layerRef.current;
    if (!layer) return;

    const nodes: HTMLSpanElement[] = [];
    for (let i = 0; i < POOL; i++) {
      const s = document.createElement("span");
      s.style.cssText =
        "position:absolute;width:6px;height:6px;background:#c8f169;opacity:0;pointer-events:none";
      layer.appendChild(s);
      nodes.push(s);
    }
    let next = 0;
    let lastX = -100;
    let lastY = -100;
    let lastT = 0;
    let magnet: HTMLElement | null = null;

    const resetMagnet = () => {
      if (magnet) magnet.style.transform = "";
      magnet = null;
    };

    const onMove = (e: PointerEvent) => {
      // Magnetic pull on opted-in primary buttons.
      const hit = (e.target as HTMLElement).closest<HTMLElement>("[data-magnetic]");
      if (hit !== magnet) {
        resetMagnet();
        magnet = hit;
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        magnet.style.transform = `translate(${dx * 10}px, ${dy * 8}px)`;
      }
      // Pixel trail, throttled by distance + time.
      const now = performance.now();
      if (now - lastT < 40 || Math.hypot(e.clientX - lastX, e.clientY - lastY) < 14)
        return;
      lastT = now;
      lastX = e.clientX;
      lastY = e.clientY;
      const node = nodes[next++ % POOL];
      const size = 4 + Math.random() * 5;
      node.style.width = `${size}px`;
      node.style.height = `${size}px`;
      node.style.background = Math.random() > 0.85 ? "#ff5a26" : "#c8f169";
      node.animate(
        [
          {
            transform: `translate(${e.clientX}px, ${e.clientY}px)`,
            opacity: 0.85,
          },
          {
            transform: `translate(${e.clientX + (Math.random() * 16 - 8)}px, ${
              e.clientY + 22
            }px) scale(0.3)`,
            opacity: 0,
          },
        ],
        { duration: 520, easing: "ease-out" },
      );
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", resetMagnet);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", resetMagnet);
      resetMagnet();
      nodes.forEach((n) => n.remove());
    };
  }, [active]);

  if (!active) return null;
  return (
    <div
      ref={layerRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
    />
  );
}
