"use client";

import { useModeStore } from "@/lib/mode-store";

/**
 * Mode-aware call to action in the hero.
 * Generator → the orange glowy recruiter box from the prototype:
 * push recruiters into the proof view.
 * Discriminator → invite them back to the creative version.
 */
export default function RecruiterCTA() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const setMode = useModeStore((s) => s.setMode);

  if (!hydrated) {
    // Reserve space to avoid layout shift before hydration.
    return <div aria-hidden className="h-24" />;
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
      data-magnetic
      onClick={() => setMode("discriminator")}
      className="group block w-full border border-recruiter bg-recruiter/10 px-5 py-4 text-left shadow-[0_0_24px_rgb(255_90_38/0.35)] transition-shadow hover:shadow-[0_0_36px_rgb(255_90_38/0.55)]"
    >
      <span className="flex items-center justify-between gap-4">
        <span className="font-display text-lg font-semibold tracking-tight sm:text-xl">
          Recruiter? Verify me in{" "}
          <em className="font-serif font-normal text-recruiter italic">60 seconds</em>
        </span>
        <span
          aria-hidden
          className="text-recruiter transition-transform group-hover:translate-x-1"
        >
          →
        </span>
      </span>
      <span className="mt-1 block font-mono text-label tracking-[0.2em] text-muted uppercase">
        Switch to Discriminator — evidence, audited ↑
      </span>
    </button>
  );
}
