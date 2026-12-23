"use client";

import { useEffect, useRef, useState } from "react";
import { sectionsForMode } from "@/lib/sections";
import { useModeStore } from "@/lib/mode-store";

/**
 * Reading progress for the training run:
 * - a thin accent progress bar pinned to the very top (all screen sizes)
 * - a desktop epoch rail (xl+) highlighting the section in view via
 *   IntersectionObserver; on smaller screens the bar alone carries it.
 * No looping animation — the bar only moves when the visitor scrolls.
 */
export default function EpochProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>("hero");
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  // Rail follows the mode: Playground (Generator) / How I Think (Discriminator).
  const sections = sectionsForMode(hydrated ? mode : "generator");

  // Scroll progress bar. Direct DOM transform via rAF — no re-renders.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const bar = barRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Highlight the epoch currently crossing the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      // A section counts as "current" when it crosses the viewport centre.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const section of sections) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
    // Re-observe when the mode (and therefore the section list) changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, mode]);

  return (
    <>
      {/* Top progress bar */}
      <div aria-hidden className="fixed inset-x-0 top-0 z-50 h-[3px]">
        <div
          ref={barRef}
          className="h-full origin-left bg-accent"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Desktop epoch rail */}
      <nav
        aria-label="Epoch progress"
        className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 xl:block"
      >
        <ul className="flex flex-col gap-1">
          {sections.map((section) => {
            const active = section.id === activeId;
            return (
              <li
                key={section.id}
                className={
                section.generatorOnly
                  ? "only-generator"
                  : section.discriminatorOnly
                    ? "only-discriminator"
                    : undefined
              }
              >
                <a
                  href={`#${section.id}`}
                  aria-current={active ? "true" : undefined}
                  aria-label={`Epoch ${section.epoch} — ${section.label}`}
                  className={`group flex items-center justify-end gap-2 py-1 font-mono text-[0.625rem] tracking-widest uppercase transition-colors ${
                    active ? "text-accent" : "text-muted/60 hover:text-ink"
                  }`}
                >
                  <span
                    className={`transition-opacity ${
                      active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {section.label}
                  </span>
                  <span>{section.epoch}</span>
                  <span
                    aria-hidden
                    className={`block h-px transition-all ${
                      active ? "w-6 bg-accent" : "w-3 bg-current"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
