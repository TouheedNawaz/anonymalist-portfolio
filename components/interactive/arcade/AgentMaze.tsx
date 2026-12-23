"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Agent Maze — LangGraph-style agent wiring, 3 rounds.
 * Easy: order the core nodes. Medium: decoys + tight budget.
 * Hard: failure injection — the tool errors, so the graph needs
 * a retry/fallback node or the run dies.
 */

interface Round {
  name: string;
  task: string;
  correct: string[];
  decoys: string[];
  budget: number;
  hint: string;
}

const ROUNDS: Round[] = [
  {
    name: "Easy",
    task: "Research SABNet and answer with sources.",
    correct: ["Plan", "Search", "Tool", "Check", "Answer"],
    decoys: [],
    budget: 1000,
    hint: "Think like a graph: plan first, verify before answering.",
  },
  {
    name: "Medium",
    task: "Same task, tighter budget — and some tempting shortcuts.",
    correct: ["Plan", "Search", "Tool", "Check", "Answer"],
    decoys: ["Guess", "Skip check"],
    budget: 800,
    hint: "Decoys look cheap. They cost you the answer.",
  },
  {
    name: "Hard",
    task: "The search tool will ERROR mid-run. Design for failure.",
    correct: ["Plan", "Search", "Tool", "Retry / fallback", "Check", "Answer"],
    decoys: ["Guess", "Email user", "Skip check"],
    budget: 900,
    hint: "Production agents need a failure path, not hope.",
  },
];

const COST: Record<string, number> = {
  Plan: 120, Search: 180, Tool: 220, Check: 150, Answer: 80,
  "Retry / fallback": 130, Guess: 40, "Skip check": 10, "Email user": 90,
};
const TRACE: Record<string, string> = {
  Plan: "🧭 Planning sub-questions…",
  Search: "🔎 Searching sources…",
  Tool: "🛠 Calling retrieval tool…",
  "Retry / fallback": "♻️ Tool error caught → fallback source used.",
  Check: "✅ Verifying claims against sources…",
  Answer: "💬 Answering with citations.",
  Guess: "🎲 Guessing without evidence…",
  "Skip check": "⏭ Skipping verification…",
  "Email user": "📧 Emailing the user instead of answering…",
};

export default function AgentMaze() {
  const [round, setRound] = useState(0);
  const [unlocked, setUnlocked] = useState(0);
  const [slots, setSlots] = useState<string[]>([]);
  const [trace, setTrace] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<null | { win: boolean; msg: string }>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const traceRef = useRef<HTMLDivElement>(null);

  // Keep the trace inside its fixed-height box: auto-scroll to latest
  // line instead of growing the page / pushing the panel down.
  useEffect(() => {
    const el = traceRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [trace]);

  const cfg = ROUNDS[round];
  const pool = [...cfg.correct, ...cfg.decoys].filter((n) => !slots.includes(n));
  const spent = slots.reduce((s, n) => s + (COST[n] ?? 100), 0);

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  function gotoRound(r: number) {
    if (timer.current) clearInterval(timer.current);
    setRound(r);
    setSlots([]);
    setTrace([]);
    setResult(null);
    setRunning(false);
  }

  function verdict(seq: string[]): { win: boolean; msg: string } {
    const exact = seq.length === cfg.correct.length && seq.every((n, i) => n === cfg.correct[i]);
    if (exact && spent <= cfg.budget)
      return { win: true, msg: `Verified answer in ${spent}/${cfg.budget} tokens. Clean graph.` };
    if (seq.includes("Guess") || seq.includes("Skip check") || !seq.includes("Check"))
      return { win: false, msg: "Hallucination: answered without verification. Confident, fluent, wrong." };
    if (round === 2 && !seq.includes("Retry / fallback"))
      return { win: false, msg: "Tool errored and the graph had no fallback — run died mid-task." };
    if (seq.includes("Email user"))
      return { win: false, msg: "The agent emailed the user instead of doing the task. Bold strategy." };
    if (spent > cfg.budget)
      return { win: false, msg: `Token budget blown (${spent}/${cfg.budget}). Loops and decoys are expensive.` };
    return { win: false, msg: "Graph looped: nodes fired out of order and never reached a verified answer." };
  }

  function run() {
    if (running || slots.length === 0) return;
    setRunning(true);
    setResult(null);
    setTrace([`▶ Task: ${cfg.task}`]);
    let i = 0;
    timer.current = setInterval(() => {
      if (i < slots.length) {
        const node = slots[i];
        const extra = round === 2 && node === "Tool" ? " ⚠️ ERROR 503 from tool!" : "";
        setTrace((t) => [...t, `${TRACE[node] ?? node}${extra}  (−${COST[node] ?? 100} tokens)`]);
        i += 1;
      } else {
        if (timer.current) clearInterval(timer.current);
        const v = verdict(slots);
        setTrace((t) => [...t, v.win ? "🏁 Done — verified." : "💥 Run failed."]);
        setResult(v);
        setRunning(false);
        if (v.win) setUnlocked((u) => Math.max(u, Math.min(2, round + 1)));
      }
    }, 480);
  }

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Agent Maze rounds">
        {ROUNDS.map((r, i) => (
          <button key={r.name} type="button" role="tab" aria-selected={round === i}
            disabled={i > unlocked} onClick={() => gotoRound(i)}
            className="border px-3.5 py-2 font-mono text-label tracking-[0.15em] uppercase disabled:opacity-40"
            style={round === i ? { borderColor: "var(--game-accent)", color: "var(--game-accent)" } : { borderColor: "var(--line)" }}>
            {i > unlocked ? "🔒 " : ""}Round {i + 1} · {r.name}
          </button>
        ))}
        <span className="ml-auto font-mono text-label tracking-[0.15em] uppercase" aria-live="polite">
          Tokens <strong style={{ color: spent > cfg.budget ? "var(--recruiter)" : "var(--game-accent)" }}>{spent}</strong>/{cfg.budget}
        </span>
      </div>

      <p className="mt-4 text-body"><strong>Task:</strong> {cfg.task} <span className="text-muted">{cfg.hint}</span></p>

      <p className="mt-4 font-mono text-label tracking-[0.2em] text-muted uppercase">Your graph — click nodes to wire them in order, click a wired node to remove it</p>
      <div className="mt-2 flex min-h-14 flex-wrap items-center gap-2 border border-dashed border-line p-3" aria-live="polite" aria-label="Wired graph">
        {slots.length === 0 ? <span className="text-muted">Empty graph…</span> : slots.map((n, i) => (
          <span key={`${n}-${i}`} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden style={{ color: "var(--game-accent)" }}>→</span> : null}
            <button type="button" disabled={running} onClick={() => setSlots(slots.filter((_, j) => j !== i))}
              className="border px-3 py-1.5 font-mono text-label uppercase" style={{ borderColor: "var(--game-accent)", color: "var(--game-accent)" }}
              aria-label={`Remove ${n} from graph`}>
              {n} ✕
            </button>
          </span>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {pool.map((n) => (
          <button key={n} type="button" disabled={running} onClick={() => setSlots([...slots, n])}
            className="border border-line px-3 py-1.5 font-mono text-label uppercase transition-colors">
            + {n} <span className="text-muted">({COST[n]}t)</span>
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={run} disabled={running || slots.length === 0}
          className="px-5 py-2.5 font-mono text-label font-bold tracking-[0.15em] uppercase disabled:opacity-40"
          style={{ background: "var(--game-accent)", color: "var(--game-accent-ink)" }}>
          {running ? "Running…" : "▶ Run agent"}
        </button>
        <button type="button" onClick={() => gotoRound(round)} disabled={running}
          className="border border-line px-4 py-2.5 font-mono text-label tracking-[0.15em] uppercase">↺ Reset round</button>
      </div>

      {/* Fixed-height trace window: always rendered so running the agent
          never grows the Epoch 03 panel or pushes controls off-screen. */}
      <div ref={traceRef} tabIndex={0}
        className="mt-4 h-44 overflow-y-auto overscroll-contain border border-line bg-surface/60 p-4 font-mono text-sm sm:h-48"
        aria-live="polite" aria-label="Agent trace log">
        {trace.length === 0 ? (
          <p className="text-muted">▶ Trace log — wire the graph, hit Run agent, and watch it think here.</p>
        ) : trace.map((line, i) => <p key={i} className="py-0.5 break-words">{line}</p>)}
      </div>

      <div className="min-h-32">
      {result ? (
        <div className="mt-4 border p-4" style={{ borderColor: "var(--game-accent)" }} aria-live="polite">
          <p className="font-display text-h3 font-semibold">{result.win ? `Round ${round + 1} cleared ✓` : "Agent failed"}</p>
          <p className="mt-1 text-muted">{result.msg}</p>
          {result.win && round < 2 ? (
            <button type="button" onClick={() => gotoRound(round + 1)}
              className="mt-3 px-4 py-2 font-mono text-label font-bold tracking-[0.15em] uppercase"
              style={{ background: "var(--game-accent)", color: "var(--game-accent-ink)" }}>
              Next round: {ROUNDS[round + 1].name} →
            </button>
          ) : null}
          {result.win && round === 2 ? (
            <p className="mt-2 text-muted">
              Lesson: agents are graphs, not magic — order, verification and failure paths decide
              whether they help or hallucinate. Touheed builds these with LangGraph —{" "}
              <a href="#skills" className="underline" style={{ color: "var(--game-accent)" }}>see Epoch 07</a>.
            </p>
          ) : null}
        </div>
      ) : null}
      </div>
    </div>
  );
}
