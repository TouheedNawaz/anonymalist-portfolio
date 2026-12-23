"use client";

import { useMemo, useState } from "react";

/**
 * Scale or Crash — system-design game.
 * Four traffic waves; spend a 100-credit budget on infrastructure
 * before each launch. Capacity must meet the wave or the site crashes.
 */

type CompId = "lb" | "cache" | "replica" | "queue" | "cdn";

const COMPONENTS: {
  id: CompId;
  name: string;
  cost: number;
  capacity: number;
  blurb: string;
}[] = [
  { id: "lb", name: "Load balancer", cost: 20, capacity: 25, blurb: "Spreads traffic across servers so no single box melts." },
  { id: "cache", name: "Cache", cost: 15, capacity: 20, blurb: "Serves hot data from memory — the database breathes again." },
  { id: "replica", name: "DB replica", cost: 25, capacity: 25, blurb: "Read copies of the database absorb query load." },
  { id: "queue", name: "Queue", cost: 15, capacity: 15, blurb: "Buffers spikes; slow work happens async instead of timing out." },
  { id: "cdn", name: "CDN", cost: 15, capacity: 20, blurb: "Static assets served from the edge, close to users." },
];

const WAVES = [
  { users: "100 users", need: 10, note: "Launch day. Friends and family." },
  { users: "10k users", need: 40, note: "A post goes mildly viral." },
  { users: "100k users", need: 70, note: "Front page. Servers sweating." },
  { users: "1M users", need: 95, note: "Full viral. Survive this." },
];
const BASE_CAPACITY = 10;
const BUDGET = 100;

export default function ScaleOrCrash() {
  const [owned, setOwned] = useState<CompId[]>([]);
  const [wave, setWave] = useState(0);
  const [state, setState] = useState<"build" | "crashed" | "won">("build");
  const [log, setLog] = useState<string>("Buy infrastructure, then launch wave 1.");
  const [uptime, setUptime] = useState(100);

  const spent = owned.reduce((s, id) => s + (COMPONENTS.find((c) => c.id === id)?.cost ?? 0), 0);
  const capacity = BASE_CAPACITY + owned.reduce((s, id) => s + (COMPONENTS.find((c) => c.id === id)?.capacity ?? 0), 0);
  const need = WAVES[Math.min(wave, 3)].need;
  const latency = useMemo(() => Math.max(38, Math.round(900 - capacity * 8.5)), [capacity]);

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
    if (capacity < need) {
      setState("crashed");
      setUptime(Math.max(41, 100 - (need - capacity)));
      setLog(`💥 Crashed at ${WAVES[wave].users}. Capacity ${capacity} < demand ${need}. The bottleneck always wins.`);
      return;
    }
    if (wave === 3) {
      setState("won");
      setLog(`🏆 Survived 1M users with ${BUDGET - spent} credits to spare. That's system design.`);
      return;
    }
    setLog(`✅ Wave ${wave + 1} survived (${WAVES[wave].users}). ${WAVES[wave + 1].note}`);
    setWave(wave + 1);
  }

  function reset() {
    setOwned([]);
    setWave(0);
    setState("build");
    setUptime(100);
    setLog("Buy infrastructure, then launch wave 1.");
  }

  const grade = state === "won" ? (spent <= 75 ? "S — lean architecture" : spent <= 90 ? "A — solid scaling" : "B — survived, pricey") : null;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-label tracking-[0.15em] uppercase" aria-live="polite">
        <span>Wave <strong style={{ color: "var(--game-accent)" }}>{Math.min(wave + 1, 4)}/4</strong> · {WAVES[Math.min(wave, 3)].users}</span>
        <span>Credits <strong style={{ color: "var(--game-accent)" }}>{BUDGET - spent}</strong>/{BUDGET}</span>
        <span>Capacity <strong style={{ color: capacity >= need ? "var(--game-accent)" : "var(--recruiter)" }}>{capacity}</strong> / demand {need}</span>
        <span>Latency ~{latency}ms</span>
        <span>Uptime {uptime}%</span>
      </div>

      {/* capacity vs demand bar */}
      <div className="mt-3 h-3 w-full border border-line" role="img" aria-label={`Capacity ${capacity} versus demand ${need}`}>
        <div className="h-full transition-all duration-500" style={{ width: `${Math.min(100, capacity)}%`, background: capacity >= need ? "var(--game-accent)" : "var(--recruiter)" }} />
      </div>
      <div className="relative h-4 font-mono text-[0.65rem] text-muted">
        <span className="absolute -translate-x-1/2" style={{ left: `${need}%` }}>▲ demand {need}</span>
      </div>

      {/* architecture diagram */}
      <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-label uppercase" aria-label="Your architecture">
        <span className="border border-line px-2.5 py-1.5">Users</span>
        {COMPONENTS.map((c) => (
          <span key={c.id} className="flex items-center gap-2">
            <span aria-hidden className="text-muted">→</span>
            <span className="border px-2.5 py-1.5" style={owned.includes(c.id) ? { borderColor: "var(--game-accent)", color: "var(--game-accent)" } : { borderColor: "var(--line)", color: "var(--muted)", opacity: 0.55 }}>
              {c.name}
            </span>
          </span>
        ))}
        <span aria-hidden className="text-muted">→</span>
        <span className="border border-line px-2.5 py-1.5">App + DB</span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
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
        <button type="button" onClick={launch} className="mt-2 px-5 py-2.5 font-mono text-label font-bold tracking-[0.15em] uppercase" style={{ background: "var(--game-accent)", color: "var(--game-accent-ink)" }}>
          Launch wave {wave + 1} — {WAVES[wave].users} →
        </button>
      ) : (
        <div className="mt-2 border p-4" style={{ borderColor: "var(--game-accent)" }}>
          <p className="font-display text-h3 font-semibold">{state === "won" ? `You scaled. Grade ${grade}` : "Site down. Users gone."}</p>
          <p className="mt-1 text-muted">
            Lesson: scaling is bottleneck-whack-a-mole under a budget — every component fixes one
            constraint and reveals the next. That&apos;s the system design Touheed practises —{" "}
            <a href="#skills" className="underline" style={{ color: "var(--game-accent)" }}>see Epoch 07</a>.
          </p>
          <button type="button" onClick={reset} className="mt-3 border border-line px-4 py-2 font-mono text-label tracking-[0.15em] uppercase">↺ Play again</button>
        </div>
      )}
      {state === "build" && owned.length > 0 ? (
        <button type="button" onClick={reset} className="ml-3 font-mono text-label tracking-[0.15em] text-muted uppercase underline">Reset</button>
      ) : null}
    </div>
  );
}
