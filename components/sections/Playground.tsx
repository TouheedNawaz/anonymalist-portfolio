"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/sections/SectionHeading";
import ScaleOrCrash from "@/components/interactive/arcade/ScaleOrCrash";
import AgentMaze from "@/components/interactive/arcade/AgentMaze";
import PacketDefender from "@/components/interactive/arcade/PacketDefender";
import { useModeStore } from "@/lib/mode-store";

/**
 * Epoch 03 — Playground arcade (Generator only).
 * Discriminator is the recruiter proof path and has no Playground:
 * this section unmounts entirely there and later epochs renumber.
 * The `only-generator` class also hides it pre-hydration via the
 * pre-paint data-mode attribute, so recruiters never see a flash.
 * Three educational games side by side; pick one and it expands
 * big inside the section. Each game has its own accent identity
 * (a little different, same lab): Scale = infra cyan blueprint,
 * Agent = violet graph, Packet = amber terminal security.
 * Accents are mode-aware CSS vars in globals.css.
 */

type GameId = "scale" | "agent" | "packet";

const GAMES: {
  id: GameId;
  title: string;
  tag: string;
  desc: string;
  teaches: string;
  meta: string;
  accentVar: string;
  inkVar: string;
}[] = [
  {
    id: "scale",
    title: "Scale or Crash",
    tag: "System design",
    desc: "Your app goes viral. Survive four traffic waves up to 1M users on a 100-credit budget — buy load balancers, cache, replicas, queues and a CDN before each launch.",
    teaches: "Teaches bottlenecks, caching, queues and scaling under a budget.",
    meta: "4 waves · ~2 min",
    accentVar: "var(--game-scale)",
    inkVar: "var(--game-scale-ink)",
  },
  {
    id: "agent",
    title: "Agent Maze",
    tag: "LangGraph agents",
    desc: "Wire an AI agent's graph in the right order or watch it loop, hallucinate and burn tokens. Three rounds: Easy, Medium with decoys, Hard with a tool that errors mid-run.",
    teaches: "Teaches agent graphs, verification and failure paths.",
    meta: "3 rounds · Easy → Hard",
    accentVar: "var(--game-agent)",
    inkVar: "var(--game-agent-ink)",
  },
  {
    id: "packet",
    title: "Packet Defender",
    tag: "Cybersecurity",
    desc: "Ten packets hit your network. Allow the real users, block phishing, scans, brute force and injection — false positives cost trust, misses cost health.",
    teaches: "Teaches threat judgement: security vs usability.",
    meta: "10 packets · ~1 min",
    accentVar: "var(--game-packet)",
    inkVar: "var(--game-packet-ink)",
  },
];

export default function Playground() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const discriminator = hydrated && mode === "discriminator";
  const [open, setOpen] = useState<GameId | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardBtnRefs = useRef<Partial<Record<GameId, HTMLButtonElement | null>>>({});

  const active = GAMES.find((g) => g.id === open) ?? null;

  useEffect(() => {
    if (!open) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  }, [open]);

  function close() {
    const prev = open;
    setOpen(null);
    if (prev) requestAnimationFrame(() => cardBtnRefs.current[prev]?.focus());
  }

  // Deep link / mode switch landing on #playground in Discriminator:
  // the section does not exist there, so move to Research (the next
  // epoch) and fix the hash instead of leaving a dead anchor / gap.
  useEffect(() => {
    if (!discriminator) return;
    const redirect = () => {
      if (window.location.hash !== "#playground") return;
      const url = new URL(window.location.href);
      url.hash = "research";
      window.history.replaceState(null, "", url);
      document
        .getElementById("research")
        ?.scrollIntoView({ behavior: "auto", block: "start" });
    };
    redirect();
    // Also catch same-document hash changes (pasted/clicked #playground
    // link while already in Discriminator - no reload, no mode change).
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [discriminator]);

  if (discriminator) return null;

  return (
    <section
      id="playground"
      aria-labelledby="playground-heading"
      className="only-generator border-t border-line"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <SectionHeading
          id="playground-heading"
          sectionId="playground"
          label="Playground — Arcade"
          heading={
            <>
              Don&apos;t just read.{" "}
              <em className="font-serif font-normal text-accent italic">Play.</em>
            </>
          }
          note="Three small games, three sides of Touheed beyond the GAN work: system design, AI agents and cybersecurity. Pick one — it opens big right here."
        />

        {!active ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {GAMES.map((g) => (
              <article
                key={g.id}
                className="flex flex-col border border-line bg-surface/60 p-5 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                style={{ borderTop: `4px solid ${g.accentVar}` }}
              >
                <p className="font-mono text-label tracking-[0.25em] uppercase" style={{ color: g.accentVar }}>
                  {g.tag}
                </p>
                <h3 className="mt-2 font-display text-h3 font-semibold">{g.title}</h3>
                <p className="mt-2 flex-1 text-body text-muted">{g.desc}</p>
                <p className="mt-3 text-sm" style={{ color: g.accentVar }}>{g.teaches}</p>
                <p className="mt-1 font-mono text-label tracking-[0.15em] text-muted uppercase">{g.meta}</p>
                <button
                  type="button"
                  ref={(el) => { cardBtnRefs.current[g.id] = el; }}
                  onClick={() => setOpen(g.id)}
                  aria-expanded={false}
                  className="mt-4 px-5 py-2.5 font-mono text-label font-bold tracking-[0.15em] uppercase"
                  style={{ background: g.accentVar, color: g.inkVar }}
                >
                  ▶ Play {g.title}
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div
            ref={panelRef}
            className="mt-8 scroll-mt-24 overflow-x-clip border bg-surface/60 p-4 sm:p-7"
            style={{ borderColor: active.accentVar, ["--game-accent" as string]: active.accentVar, ["--game-accent-ink" as string]: active.inkVar }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={close}
                className="px-4 py-2.5 font-mono text-label font-bold tracking-[0.15em] uppercase transition-transform hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
                style={{
                  background: active.accentVar,
                  color: active.inkVar,
                  boxShadow: `0 0 22px -4px ${active.accentVar}`,
                }}
              >
                ← Back to arcade
              </button>
              <div className="flex flex-wrap gap-2" aria-label="Switch game">
                {GAMES.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setOpen(g.id)}
                    aria-pressed={open === g.id}
                    className="border px-3 py-2 font-mono text-label tracking-[0.12em] uppercase"
                    style={open === g.id
                      ? { borderColor: g.accentVar, color: g.accentVar }
                      : { borderColor: "var(--line)", color: "var(--muted)" }}
                  >
                    {g.title}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-5 font-mono text-label tracking-[0.25em] uppercase" style={{ color: active.accentVar }}>
              {active.tag} · {active.meta}
            </p>
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="mt-1 font-display text-h2 leading-tight font-semibold tracking-tight outline-none"
            >
              {active.title}
            </h3>
            <p className="mt-2 max-w-3xl text-muted">{active.desc}</p>

            <div className="mt-6 min-w-0">
              {open === "scale" ? <ScaleOrCrash /> : null}
              {open === "agent" ? <AgentMaze /> : null}
              {open === "packet" ? <PacketDefender /> : null}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
