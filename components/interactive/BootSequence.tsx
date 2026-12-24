"use client";

import { useEffect, useState } from "react";

/**
 * Page-load boot sequence (~650ms, once per session).
 * The pre-paint script in app/layout.tsx sets html[data-boot="show"]
 * only when eligible (Generator, motion allowed, not yet booted this
 * session) — CSS reveals this overlay before first paint, content
 * renders underneath so nothing blocks LCP. Click / any key skips.
 * Discriminator deep links never boot: recruiters don't wait.
 */
const LINES = [
  "anonymalist@latent-space:~$ ./boot --epoch 00",
  "loading latent space .......... ok",
  "z ~ N(0, I) ................... sampled",
  "generator warm ................ ready",
];

export default function BootSequence() {
  const [gone, setGone] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Not eligible: CSS keeps the overlay display:none, nothing to do.
    if (document.documentElement.dataset.boot !== "show") return;
    try {
      sessionStorage.setItem("latent-space-booted", "1");
    } catch {
      // Storage disabled: boot may repeat, still skippable.
    }
    const timers: number[] = [];
    const finish = () => {
      setFading(true);
      timers.push(
        window.setTimeout(() => {
          delete document.documentElement.dataset.boot;
          setGone(true);
        }, 180),
      );
    };
    timers.push(window.setTimeout(finish, 650));
    const skip = () => finish();
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (gone) return null;
  return (
    <div
      aria-hidden
      className={`boot-overlay fixed inset-0 z-[100] flex items-center justify-center bg-[#10110e] transition-opacity duration-200 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="min-h-40 w-[min(88vw,30rem)] border border-[#c8f169]/40 bg-[#171812] px-5 py-4 font-mono text-[0.8rem] leading-6 text-[#a8a496]">
        {LINES.map((line, i) => (
          <p
            key={line}
            className={`boot-line ${i === 0 ? "text-[#f2efe6]" : ""}`}
            style={{ animationDelay: `${60 + i * 110}ms` }}
          >
            {line}
          </p>
        ))}
        <p className="text-[#c8f169]">
          ▸ entering epoch 00<span className="animate-pulse">_</span>
        </p>
      </div>
    </div>
  );
}
