"use client";

import { useEffect } from "react";
import { useModeStore, type Mode } from "@/lib/mode-store";

const OPTIONS: { value: Mode; label: string }[] = [
  { value: "generator", label: "Generator" },
  { value: "discriminator", label: "Discriminator" },
];

/**
 * The signature toggle. Recruiters get an explicit hint because
 * Discriminator mode is the 60-second proof view built for them.
 */
export default function ModeToggle() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const setMode = useModeStore((s) => s.setMode);
  const hydrate = useModeStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className="flex flex-col items-end gap-1">
      <div
        role="group"
        aria-label="Portfolio mode"
        className="flex border border-line bg-surface p-1"
      >
        {OPTIONS.map((option) => {
          const active = hydrated && mode === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => setMode(option.value)}
              className={`px-3 py-1.5 font-mono text-label tracking-widest uppercase transition-colors sm:px-4 ${
                active
                  ? "bg-accent font-semibold text-accent-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <span className="hidden font-mono text-[0.625rem] tracking-[0.2em] text-muted uppercase sm:block">
        Recruiters start here ↑
      </span>
    </div>
  );
}
