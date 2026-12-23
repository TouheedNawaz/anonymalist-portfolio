"use client";

import { useModeStore } from "@/lib/mode-store";
import { epochForSection } from "@/lib/sections";

/**
 * Footer: identity, terminal prompt, mode-aware sign-off, back-to-top.
 * Real external links (GitHub/LinkedIn/email) land with the content step —
 * until then nothing here pretends to be a link it isn't.
 */
export default function Footer() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);

  const backToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-display text-lg font-semibold tracking-tight">
              Md. Touheed Nawaz <span className="text-muted">·</span>{" "}
              <span className="text-accent">AnonyMalist</span>
            </p>
            <p className="mt-1 font-mono text-sm text-muted">
              <span className="text-accent">anonymalist@latent-space</span>:~$ exit
            </p>
          </div>

          <button
            type="button"
            onClick={backToTop}
            className="border border-line bg-surface px-4 py-2.5 font-mono text-label tracking-widest uppercase transition-colors hover:border-accent hover:text-accent"
          >
            Back to top ↑
          </button>
        </div>

        <div className="flex flex-col gap-2 border-t border-line/60 pt-4 font-mono text-label tracking-widest text-muted uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>
            Latent Space Lab —{" "}
            {hydrated && mode === "discriminator"
              ? "Discriminator view · proof first"
              : "Generator view · noise in, identity out"}
          </p>
          <a href="#contact" className="transition-colors hover:text-accent">
            Epoch {epochForSection("contact", hydrated ? mode : "generator")} · Contact →
          </a>
        </div>
      </div>
    </footer>
  );
}
