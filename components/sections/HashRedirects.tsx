"use client";

import { useEffect } from "react";
import { useModeStore } from "@/lib/mode-store";

/**
 * Graceful redirects for hashes whose section does not exist in the
 * current mode (or anymore at all), so old/shared links never land
 * on a dead anchor or a layout gap:
 *  - #playground in Discriminator  -> #research (next epoch there)
 *  - #thinking in Generator        -> #skills (next epoch there)
 *  - #lab in either mode           -> #skills (Creative Lab removed)
 */
const REDIRECTS: Record<string, { generator?: string; discriminator?: string }> = {
  playground: { discriminator: "research" },
  thinking: { generator: "skills" },
  lab: { generator: "skills", discriminator: "skills" },
};

export default function HashRedirects() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);

  useEffect(() => {
    if (!hydrated) return;
    const redirect = () => {
      const id = window.location.hash.replace(/^#/, "");
      const target = REDIRECTS[id]?.[mode];
      if (!target) return;
      const url = new URL(window.location.href);
      url.hash = target;
      window.history.replaceState(null, "", url);
      document
        .getElementById(target)
        ?.scrollIntoView({ behavior: "auto", block: "start" });
    };
    redirect();
    // Also catch same-document hash changes (pasted/clicked link
    // while already on the page — no reload, no mode change).
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [hydrated, mode]);

  return null;
}
