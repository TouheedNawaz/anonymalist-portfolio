"use client";

import { useEffect, useState } from "react";
import { useModeStore, type Mode } from "@/lib/mode-store";

const OPTIONS: { value: Mode; label: string }[] = [
  { value: "generator", label: "Generator" },
  { value: "discriminator", label: "Discriminator" },
];

/** How long the orange recruiter tag stays under the toggle. */
const TAG_VISIBLE_MS = 12_000;

/**
 * The signature toggle. In Generator mode an orange
 * "RECRUITERS START HERE ↑" tag hangs under the Discriminator side
 * for ~12 seconds (prototype behaviour), then disappears so it
 * doesn't nag. Absolutely positioned: zero layout shift. It never
 * shows in Discriminator mode. Reduced-motion visitors get the same
 * tag without the fade/pulse (global CSS kills transitions).
 */
export default function ModeToggle({
  recruiterTag = false,
}: {
  /** Show the timed recruiter tag (desktop header instance only). */
  recruiterTag?: boolean;
}) {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const setMode = useModeStore((s) => s.setMode);
  const hydrate = useModeStore((s) => s.hydrate);
  const [tagExpired, setTagExpired] = useState(false);
  const tagVisible = recruiterTag && hydrated && mode === "generator" && !tagExpired;

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!tagVisible) return;
    const timer = window.setTimeout(() => setTagExpired(true), TAG_VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [tagVisible]);

  return (
    <div className="relative">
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
              onClick={(e) => setMode(option.value, { instant: e.detail === 0 })}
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

      {recruiterTag && (
        <span
          aria-hidden={!tagVisible}
          className={`pointer-events-none absolute top-full right-0 z-50 mt-2.5 bg-recruiter px-3 py-1.5 font-mono text-[0.625rem] font-semibold tracking-[0.2em] whitespace-nowrap text-accent-ink uppercase shadow-[0_0_18px_rgb(255_90_38/0.5)] transition-opacity duration-700 ${
            tagVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Caret pointing up at the Discriminator button */}
          <span
            aria-hidden
            className="absolute -top-1 right-8 h-2 w-2 rotate-45 bg-recruiter"
          />
          Recruiters start here ↑
        </span>
      )}
    </div>
  );
}
