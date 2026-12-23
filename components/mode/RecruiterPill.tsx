"use client";

import { useState } from "react";
import { useModeStore } from "@/lib/mode-store";

const DISMISS_KEY = "recruiter-pill-dismissed";

/**
 * Floating bottom dialog pill from the prototype:
 * "Recruiter? Verify me in 60 seconds → Switch to Discriminator".
 * Generator mode only — Discriminator visitors are already where the
 * pill points, so it never nags there. Dismissible for the session.
 */
export default function RecruiterPill() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const setMode = useModeStore((s) => s.setMode);
  // Lazy init from sessionStorage; safe because the pill renders
  // nothing until the mode store hydrates, so no hydration mismatch.
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (!hydrated || dismissed || mode !== "generator") return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Session-only dismissal still applies via state.
    }
  };

  return (
    <div className="fixed inset-x-4 bottom-4 z-40 flex justify-center sm:inset-x-auto sm:right-6 sm:bottom-6 sm:justify-end">
      <div className="flex max-w-full items-center gap-1 rounded-full border border-recruiter/70 bg-bg/95 py-1.5 pr-1.5 pl-4 shadow-[0_0_24px_rgb(255_90_38/0.35)] backdrop-blur-md">
        <button
          type="button"
          onClick={() => setMode("discriminator")}
          className="min-w-0 text-left font-mono text-xs leading-snug tracking-wide sm:text-sm"
        >
          Recruiter? <span className="text-recruiter">Verify me in 60 seconds</span> →
          Switch to Discriminator
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss recruiter shortcut"
          className="flex min-h-8 min-w-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden>×</span>
        </button>
      </div>
    </div>
  );
}
