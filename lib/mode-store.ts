import { create } from "zustand";

/**
 * Generator ⇄ Discriminator mode.
 *
 * One source of truth (content), two presentations. Mode resolution order:
 *   1. URL query  ?mode=discriminator   (shareable recruiter link)
 *   2. localStorage saved preference
 *   3. Default: generator
 *
 * The initial value is resolved before first paint by an inline script in
 * app/layout.tsx (sets data-mode on <html>), then this store hydrates from
 * that attribute — so there is no theme flash and no hydration mismatch.
 */

export type Mode = "generator" | "discriminator";

export const MODE_STORAGE_KEY = "latent-space-mode";

/** Fired when a mode switch should play the pixel-noise morph wipe. */
export const MODE_MORPH_EVENT = "latent-space-mode-morph";

export function isMode(value: string | null | undefined): value is Mode {
  return value === "generator" || value === "discriminator";
}

/** Client-only: resolve mode from URL > localStorage > generator. */
export function resolveInitialMode(): Mode {
  const fromUrl = new URLSearchParams(window.location.search).get("mode");
  if (isMode(fromUrl)) return fromUrl;
  try {
    const saved = window.localStorage.getItem(MODE_STORAGE_KEY);
    if (isMode(saved)) return saved;
  } catch {
    // Private mode / storage disabled — fall through to default.
  }
  return "generator";
}

interface ModeState {
  mode: Mode;
  /** True once the store has synced with the pre-paint data-mode. */
  hydrated: boolean;
  setMode: (mode: Mode, opts?: { instant?: boolean }) => void;
  toggleMode: () => void;
  applyMode: (mode: Mode) => void;
  hydrate: () => void;
}

export const useModeStore = create<ModeState>((set, get) => ({
  mode: "generator",
  hydrated: false,

  setMode: (mode, opts) => {
    if (mode === get().mode && get().hydrated) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!opts?.instant && !reduced && get().hydrated) {
      // Pixel-noise morph: overlay covers, mode swaps mid-wipe.
      window.dispatchEvent(new CustomEvent(MODE_MORPH_EVENT, { detail: { mode } }));
      window.setTimeout(() => get().applyMode(mode), 300);
      return;
    }
    get().applyMode(mode);
  },

  applyMode: (mode) => {
    document.documentElement.dataset.mode = mode;
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, mode);
    } catch {
      // Non-fatal: mode still applies for this session.
    }
    // Shallow URL update so the current view is always shareable.
    const url = new URL(window.location.href);
    url.searchParams.set("mode", mode);
    window.history.replaceState(null, "", url);
    set({ mode });
  },

  toggleMode: () =>
    get().setMode(get().mode === "generator" ? "discriminator" : "generator"),

  hydrate: () => {
    if (get().hydrated) return;
    const fromDom = document.documentElement.dataset.mode;
    set({ mode: isMode(fromDom) ? fromDom : resolveInitialMode(), hydrated: true });
  },
}));
