"use client";

import { useMemo, useState } from "react";

/**
 * Scale or Crash — system-design game.
 * Four traffic waves; spend a 100-credit budget on infrastructure
 * before each launch. Total capacity AND every tier (app / db / edge)
 * must meet the wave forecast, or the bottleneck crashes the site.
 * Right column: live architecture diagram (FIG. 03) + forecast bars,
 * nodes light up as components are bought.
 */

type CompId = "lb" | "cache" | "replica" | "queue" | "cdn";
type Tier = "app" | "db" | "edge";

const COMPONENTS: {
  id: CompId;
  name: string;
  cost: number;
  capacity: number;
  blurb: string;
  tiers: Partial<Record<Tier, number>>;
}[] = [
  { id: "lb", name: "Load balancer", cost: 20, capacity: 25, blurb: "Spreads traffic across servers so no single box melts.", tiers: { app: 6, edge: 2 } },
  { id: "cache", name: "Cache", cost: 15, capacity: 20, blurb: "Serves hot data from memory — the database breathes again.", tiers: { db: 4 } },
  { id: "replica", name: "DB replica", cost: 25, capacity: 25, blurb: "Read copies of the database absorb query load.", tiers: { db: 6 } },
  { id: "queue", name: "Queue", cost: 15, capacity: 15, blurb: "Buffers spikes; slow work happens async instead of timing out.", tiers: { app: 3 } },
  { id: "cdn", name: "CDN", cost: 15, capacity: 20, blurb: "Static assets served from the edge, close to users.", tiers: { edge: 6 } },
];

const WAVES = [
  { users: "100 users", need: 10, note: "A quiet launch. One server handles this in its sleep — but look at the waves coming and spend with the end in mind.", load: { app: 2, db: 2, edge: 2 } },
  { users: "10k users", need: 40, note: "A post goes mildly viral. The single box is sweating.", load: { app: 5, db: 5, edge: 4 } },
  { users: "100k users", need: 70, note: "Front page. Every tier is a bottleneck candidate now.", load: { app: 7, db: 7, edge: 6 } },
  { users: "1M users", need: 95, note: "Full viral. Survive this and you can call it architecture.", load: { app: 9, db: 9, edge: 8 } },
];
const BASE_CAPACITY = 10;
const BASE_TIER = 3;
const BUDGET = 100;
const TIER_LABEL: Record<Tier, string> = { app: "App load", db: "DB load", edge: "Edge load" };

/** Diagram nodes: position in % inside the FIG. 03 box. */
const NODES: { key: string; title: string; sub: string; comp?: CompId; x: number; y: number }[] = [
  { key: "users", title: "USERS", sub: "", x: 12, y: 42 },
  { key: "cdn", title: "CDN", sub: "edge cache", comp: "cdn", x: 38, y: 4 },
  { key: "lb", title: "LOAD BAL.", sub: "traffic split", comp: "lb", x: 38, y: 42 },
  { key: "queue", title: "QUEUE", sub: "async buffer", comp: "queue", x: 29, y: 76 },
  { key: "app", title: "APP SERVERS", sub: "", x: 66, y: 20 },
  { key: "db", title: "DATABASE", sub: "primary", x: 66, y: 54 },
  { key: "cache", title: "CACHE", sub: "hot data", comp: "cache", x: 55, y: 82 },
  { key: "replica", title: "REPLICA", sub: "read copies", comp: "replica", x: 84, y: 82 },
];
const EDGES: [string, string][] = [
  ["users", "cdn"], ["users", "lb"], ["users", "queue"],
  ["cdn", "app"], ["lb", "app"], ["queue", "app"],
  ["app", "db"], ["db", "cache"], ["db", "replica"],
];

export default function ScaleOrCrash() {
  const [owned, setOwned] = useState<CompId[]>([]);
  const [wave, setWave] = useState(0);
  const [state, setState] = useState<"build" | "crashed" | "won">("build");
  const [log, setLog] = useState<string>("Buy infrastructure, then launch wave 1.");
  const [uptime, setUptime] = useState(100);

  const spent = owned.reduce((s, id) => s + (COMPONENTS.find((c) => c.id === id)?.cost ?? 0), 0);
  const capacity = BASE_CAPACITY + owned.reduce((s, id) => s + (COMPONENTS.find((c) => c.id === id)?.capacity ?? 0), 0);
  const waveCfg = WAVES[Math.min(wave, 3)];
  const need = waveCfg.need;
  const tierCap = useMemo(() => {
    const t: Record<Tier, number> = { app: BASE_TIER, db: BASE_TIER, edge: BASE_TIER };
    for (const id of owned) {
      const comp = COMPONENTS.find((c) => c.id === id);
      if (!comp) continue;
      (Object.keys(comp.tiers) as Tier[]).forEach((k) => { t[k] += comp.tiers[k] ?? 0; });
    }
    return t;
  }, [owned]);
  const bottleneck = (Object.keys(TIER_LABEL) as Tier[]).find((t) => tierCap[t] < waveCfg.load[t]) ?? null;
  const latency = useMemo(() => Math.max(38, Math.round(900 - capacity * 8.5)), [capacity]);
  const archLabel =
    owned.length === 0 ? "ONE LONELY SERVER"
    : owned.length <= 2 ? "GETTING SERIOUS"
    : owned.length <= 4 ? "REAL ARCHITECTURE"
    : "FULLY SCALED STACK";

  function buy(id: CompId) {
    if (state !== "build" || owned.includes(id)) return;
    const comp = COMPONENTS.find((c) => c.id === id)!;
    if (spent + comp.cost > BUDGET) {
      setLog(`Not enough credits for ${comp.name}. Budget is the real boss.`);
      return;
    }
    setOwned([...owned, id]);
    setLog(`${comp.name} online. ${comp.blurb}`);
  }

  function launch() {
    if (state !== "build") return;
    if (capacity < need || bottleneck) {
      setState("crashed");
      setUptime(Math.max(41, 100 - Math.max(need - capacity, 12)));
      setLog(
        bottleneck && capacity >= need
          ? `💥 Crashed at ${waveCfg.users} — the ${TIER_LABEL[bottleneck].replace(" load", "")} tier melted (${waveCfg.load[bottleneck]} load vs ${tierCap[bottleneck]} capacity). Total capacity means nothing if one tier dies.`
          : `💥 Crashed at ${waveCfg.users}. Capacity ${capacity} < demand ${need}. The bottleneck always wins.`,
      );
      return;
    }
    if (wave === 3) {
      setState("won");
      setLog(`🏆 Survived 1M users with ${BUDGET - spent} credits to spare. That's system design.`);
      return;
    }
    setLog(`✅ Wave ${wave + 1} survived (${waveCfg.users}). ${WAVES[wave + 1].note}`);
    setWave(wave + 1);
  }

  function reset() {
    setOwned([]);
    setWave(0);
    setState("build");
    setUptime(100);
    setLog("Buy infrastructure, then launch wave 1.");
  }

  const grade = state === "won" ? (spent <= 80 ? "S — lean architecture" : spent <= 90 ? "A — solid scaling" : "B — survived, pricey") : null;
  const nodePos = Object.fromEntries(NODES.map((n) => [n.key, n]));
  const nodeOn = (n: (typeof NODES)[number]) => !n.comp || owned.includes(n.comp);

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-label tracking-[0.15em] uppercase" aria-live="polite">
        <span>Wave <strong style={{ color: "var(--game-accent)" }}>{Math.min(wave + 1, 4)}/4</strong> · {waveCfg.users}</span>
        <span>Credits <strong style={{ color: "var(--game-accent)" }}>{BUDGET - spent}</strong>/{BUDGET}</span>
        <span>Capacity <strong style={{ color: capacity >= need && !bottleneck ? "var(--game-accent)" : "var(--recruiter)" }}>{capacity}</strong> / demand {need}</span>
        <span>Latency ~{latency}ms</span>
        <span>Uptime {uptime}%</span>
      </div>

      <div className="mt-4 grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
        {/* LEFT — shop + launch */}
        <div className="min-w-0">
          {/* capacity vs demand bar */}
          <div className="h-3 w-full border border-line" role="img" aria-label={`Capacity ${capacity} versus demand ${need}`}>
            <div className="h-full transition-all duration-500" style={{ width: `${Math.min(100, capacity)}%`, background: capacity >= need && !bottleneck ? "var(--game-accent)" : "var(--recruiter)" }} />
          </div>
          <div className="relative h-4 font-mono text-[0.65rem] text-muted">
            <span className="absolute -translate-x-1/2" style={{ left: `${need}%` }}>▲ demand {need}</span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5 xl:grid-cols-3">
            {COMPONENTS.map((c) => {
              const has = owned.includes(c.id);
              const afford = spent + c.cost <= BUDGET;
              return (
                <button key={c.id} type="button" onClick={() => buy(c.id)} disabled={has || state !== "build"}
                  aria-pressed={has}
                  className="border p-3 text-left transition-colors disabled:cursor-default"
                  style={{ borderColor: has ? "var(--game-accent)" : "var(--line)", opacity: !has && !afford ? 0.5 : 1 }}>
                  <span className="block font-display text-base font-semibold">{has ? "✓ " : ""}{c.name}</span>
                  <span className="mt-1 block font-mono text-label text-muted">{c.cost} credits · +{c.capacity} capacity</span>
                  <span className="mt-1.5 block text-sm text-muted">{c.blurb}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-4 min-h-6 text-body" aria-live="polite">{log}</p>

          {state === "build" ? (
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={launch} className="px-5 py-2.5 font-mono text-label font-bold tracking-[0.15em] uppercase" style={{ background: "var(--game-accent)", color: "var(--game-accent-ink)" }}>
                Launch wave {wave + 1} — {waveCfg.users} →
              </button>
              {owned.length > 0 ? (
                <button type="button" onClick={reset} className="font-mono text-label tracking-[0.15em] text-muted uppercase underline">Reset</button>
              ) : null}
            </div>
          ) : (
            <div className="border p-4" style={{ borderColor: "var(--game-accent)" }}>
              <p className="font-display text-h3 font-semibold">{state === "won" ? `You scaled. Grade ${grade}` : "Site down. Users gone."}</p>
              <p className="mt-1 text-muted">
                Lesson: scaling is bottleneck-whack-a-mole under a budget — every component fixes one
                constraint and reveals the next. That&apos;s the system design Touheed practises —{" "}
                <a href="#skills" className="underline" style={{ color: "var(--game-accent)" }}>see Epoch 05</a>.
              </p>
              <button type="button" onClick={reset} className="mt-3 border border-line px-4 py-2 font-mono text-label tracking-[0.15em] uppercase">↺ Play again</button>
            </div>
          )}
        </div>

        {/* RIGHT — architecture diagram + forecast */}
        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <div className="relative h-64 w-full overflow-hidden border border-line bg-surface/60 sm:h-72" role="img"
            aria-label={`Architecture diagram: ${owned.length === 0 ? "users hitting one app server and database" : `installed: ${owned.map((id) => COMPONENTS.find((c) => c.id === id)?.name).join(", ")}`}`}>
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              {EDGES.map(([a, b]) => {
                const na = nodePos[a]; const nb = nodePos[b];
                const on = nodeOn(na) && nodeOn(nb);
                return (
                  <line key={`${a}-${b}`} x1={na.x} y1={na.y + 7} x2={nb.x} y2={nb.y + 7}
                    stroke={on ? "var(--game-accent)" : "var(--line)"} strokeWidth={on ? 0.45 : 0.3}
                    strokeDasharray={on ? undefined : "1.4 1.4"} opacity={on ? 0.85 : 0.7} vectorEffect="non-scaling-stroke" />
                );
              })}
            </svg>
            {NODES.map((n) => {
              const on = nodeOn(n);
              const sub = n.key === "users" ? waveCfg.users : n.key === "app" ? (owned.includes("lb") ? "behind LB" : "single box") : on ? n.sub : "not installed";
              return (
                <div key={n.key}
                  className="absolute w-[23%] min-w-15 -translate-x-1/2 border px-1.5 py-1.5 text-center transition-all duration-500"
                  style={{
                    left: `${n.x}%`, top: `${n.y}%`,
                    borderColor: on ? "var(--game-accent)" : "var(--line)",
                    borderStyle: on ? "solid" : "dashed",
                    color: on ? "var(--game-accent)" : "var(--muted)",
                    opacity: on ? 1 : 0.55,
                    background: "var(--surface)",
                    boxShadow: on && n.comp ? "0 0 14px -4px var(--game-accent)" : undefined,
                  }}>
                  <span className="block font-mono text-[0.62rem] leading-tight font-bold tracking-[0.08em] sm:text-label">{n.title}</span>
                  <span className="block font-mono text-[0.58rem] leading-tight opacity-80 sm:text-[0.65rem]">{sub}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 font-mono text-label tracking-[0.2em] uppercase">
            <span className="text-muted">Fig. 03 — Your architecture</span>
            <span className="font-bold" style={{ color: "var(--game-accent)" }}>{archLabel}</span>
          </div>

          <div className="mt-3 border border-line bg-surface/60 p-4">
            <p className="font-mono text-label tracking-[0.2em] uppercase" style={{ color: "var(--recruiter)" }}>
              Forecast — wave {Math.min(wave + 1, 4)} · {waveCfg.users}
            </p>
            <div className="mt-3 space-y-2.5">
              {(Object.keys(TIER_LABEL) as Tier[]).map((t) => {
                const load = waveCfg.load[t];
                const cap = tierCap[t];
                const over = load > cap;
                return (
                  <div key={t} className="flex items-center gap-3 font-mono text-label uppercase">
                    <span className="w-20 shrink-0 tracking-[0.12em]">{TIER_LABEL[t]}</span>
                    <div className="h-2.5 min-w-0 flex-1 border border-line" role="img" aria-label={`${TIER_LABEL[t]} ${load} of ${cap} capacity${over ? ", overloaded" : ""}`}>
                      <div className="h-full transition-all duration-500"
                        style={{ width: `${Math.min(100, (load / Math.max(cap, load)) * 100)}%`, background: over ? "var(--recruiter)" : "var(--game-accent)" }} />
                    </div>
                    <span className="w-12 shrink-0 text-right" style={{ color: over ? "var(--recruiter)" : undefined }}>{load} / {cap}</span>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-sm text-muted">{waveCfg.note}</p>
            {bottleneck ? (
              <p className="mt-1 font-mono text-label tracking-[0.12em] uppercase" style={{ color: "var(--recruiter)" }}>
                ⚠ {TIER_LABEL[bottleneck]} will bottleneck — fix that tier before launching.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
