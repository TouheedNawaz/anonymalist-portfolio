"use client";

import { useModeStore } from "@/lib/mode-store";

/**
 * Mode-aware call to action in the hero.
 * Generator → push recruiters into the proof view.
 * Discriminator → invite them back to the creative version.
 */
export default function RecruiterCTA() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const setMode = useModeStore((s) => s.setMode);

  if (!hydrated) {
    // Reserve space to avoid layout shift before hydration.
    return <div aria-hidden className="h-12" />;
  }

  if (mode === "discriminator") {
    return (
      <button
        type="button"
        onClick={() => setMode("generator")}
        className="inline-flex min-h-12 items-center border border-ink px-5 py-3 font-mono text-sm tracking-wide uppercase transition-colors hover:bg-ink hover:text-bg"
      >
        ← Want the creative version? Switch to Generator
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setMode("discriminator")}
      className="inline-flex min-h-12 items-center bg-accent px-5 py-3 font-mono text-sm font-semibold tracking-wide text-accent-ink uppercase transition-transform hover:-translate-y-0.5"
    >
      Recruiter? Verify me in 60 seconds → Switch to Discriminator
    </button>
  );
}
