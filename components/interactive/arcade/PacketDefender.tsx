"use client";

import { useState } from "react";

/**
 * Packet Defender — cybersecurity judgement game.
 * 10 packets, allow or block. Each packet shows an incoming-traffic
 * detail box (source / port / payload / rate) with the tell hidden
 * in the details. Blocking real users costs trust; letting attacks
 * through costs network health.
 */

interface Packet {
  label: string;
  source: string;
  port: string;
  payload: string;
  rate: string;
  attack: boolean;
  tell: string;
}

const PACKETS: Packet[] = [
  { label: "HTTPS login — known user, usual city", source: "192.168.1.24 · home Wi-Fi", port: "443 / HTTPS", payload: "GET /home — Chrome, normal headers", rate: "3 req/min", attack: false, tell: "Boring is good: known device, normal behaviour." },
  { label: "“Your bank account is locked!!” email link", source: "bank-secure-login.example · unknown sender", port: "25 / SMTP → link click", payload: "“Verify your PIN in 10 minutes or lose access!”", rate: "1 urgent email", attack: true, tell: "Phishing: lookalike domain + urgency + credential ask." },
  { label: "Port probes sweeping the network", source: "203.0.113.77 · foreign VPS", port: "21, 22, 23, 80, 443, 3389…", payload: "SYN packets, no completed handshake", rate: "1,000 probes / 10 sec", attack: true, tell: "Port scan: reconnaissance before an attack." },
  { label: "API request with valid key, normal quota", source: "api-client · registered app", port: "443 / HTTPS", payload: "GET /v1/projects — valid API key", rate: "steady 60 req/min, 200s all week", attack: false, tell: "Legit API traffic: authenticated, predictable." },
  { label: "Failed logins hammering one account", source: "rotating IPs · rotating user-agents", port: "443 / HTTPS login", payload: "Password-list pattern, same username", rate: "500 attempts / 2 min", attack: true, tell: "Brute force / credential stuffing." },
  { label: "Software update from vendor CDN", source: "updates.vendor-cdn.example", port: "443 / HTTPS", payload: "Signed package · checksum matches", rate: "scheduled window, one download", attack: false, tell: "Signed + verified checksum = trust it." },
  { label: "Search box input with SQL metacharacters", source: "198.51.100.9 · first visit", port: "443 / HTTPS form", payload: "' OR 1=1 -- in the login field", rate: "14 variants / 1 min", attack: true, tell: "SQL injection attempt — classic, still works on lazy code." },
  { label: "Grandma video-calling family, Sunday 11am", source: "known contact · usual device", port: "3478 / WebRTC", payload: "Video stream to family group", rate: "usual time, usual duration", attack: false, tell: "Block this and trust tanks. Real users look like this." },
  { label: "“Invoice.pdf.exe” attachment from stranger", source: "no prior contact · spoofed name", port: "25 / SMTP attachment", payload: "Invoice.pdf.exe — double extension, executable", rate: "1 email, 2.4 MB attachment", attack: true, tell: "Malware delivery: double extension is the oldest trick." },
  { label: "New employee, first login, IT laptop", source: "office network · managed device", port: "443 / HTTPS + MFA", payload: "MFA passed · helpdesk ticket exists", rate: "first login, normal pace", attack: false, tell: "New ≠ malicious: MFA + managed device + paper trail." },
];

export default function PacketDefender() {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(100);
  const [trust, setTrust] = useState(100);
  const [feedback, setFeedback] = useState<null | { ok: boolean; text: string }>(null);
  const done = idx >= PACKETS.length;
  const pkt = PACKETS[Math.min(idx, PACKETS.length - 1)];

  function decide(block: boolean) {
    if (feedback || done) return;
    const ok = block === pkt.attack;
    if (ok) setScore(score + 1);
    if (!ok && pkt.attack) setHealth(Math.max(0, health - 25));
    if (!ok && !pkt.attack) setTrust(Math.max(0, trust - 25));
    setFeedback({
      ok,
      text: ok
        ? `✅ Correct — ${pkt.attack ? "attack blocked" : "real traffic allowed"}. ${pkt.tell}`
        : pkt.attack
          ? `💥 Attack got through! ${pkt.tell}`
          : `🚫 False positive — you blocked a real user. ${pkt.tell}`,
    });
  }

  function next() {
    setFeedback(null);
    setIdx(idx + 1);
  }

  function reset() {
    setIdx(0); setScore(0); setHealth(100); setTrust(100); setFeedback(null);
  }

  const grade = score >= 9 ? "S — SOC analyst material" : score >= 7 ? "A — sharp eye" : score >= 5 ? "B — survived the shift" : "C — the network remembers this";
  const rows: [string, string][] = [
    ["Source", pkt.source],
    ["Port", pkt.port],
    ["Payload", pkt.payload],
    ["Rate", pkt.rate],
  ];

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-label tracking-[0.15em] uppercase" aria-live="polite">
        <span>Packet <strong style={{ color: "var(--game-accent)" }}>{Math.min(idx + 1, 10)}/10</strong></span>
        <span>Score <strong style={{ color: "var(--game-accent)" }}>{score}</strong></span>
        <span>Network health <strong style={{ color: health < 60 ? "var(--recruiter)" : "var(--game-accent)" }}>{health}%</strong></span>
        <span>User trust <strong style={{ color: trust < 60 ? "var(--recruiter)" : "var(--game-accent)" }}>{trust}%</strong></span>
        <button type="button" onClick={reset} className="ml-auto border border-line px-3 py-1.5 tracking-[0.15em] uppercase">↺ Reset</button>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3" aria-hidden>
        <div className="h-2.5 border border-line"><div className="h-full transition-all duration-500" style={{ width: `${health}%`, background: "var(--game-accent)" }} /></div>
        <div className="h-2.5 border border-line"><div className="h-full bg-accent transition-all duration-500" style={{ width: `${trust}%` }} /></div>
      </div>

      {!done ? (
        <div className="mx-auto mt-5 w-full max-w-3xl">
          {/* incoming-traffic detail box */}
          <div className="border bg-surface/60" style={{ borderColor: "var(--game-accent)" }}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2.5 sm:px-5">
              <p className="font-mono text-label tracking-[0.25em] uppercase">Incoming traffic</p>
              <p className="font-mono text-label tracking-[0.2em]" style={{ color: "var(--recruiter)" }}>
                PKT-{String(idx + 1).padStart(3, "0")}
              </p>
            </div>
            <p className="px-4 pt-3 font-display text-h3 font-semibold sm:px-5">{pkt.label}</p>
            <dl className="px-4 py-3 sm:px-5">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 border-b border-line/60 py-2 last:border-b-0 sm:grid-cols-[7rem_minmax(0,1fr)]">
                  <dt className="font-mono text-label tracking-[0.2em] text-muted uppercase">{k}</dt>
                  <dd className="min-w-0 font-mono text-sm break-words" style={k === "Payload" ? { color: "var(--game-accent)" } : undefined}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* fixed-height verdict zone so the panel never jumps */}
          <div className="mt-4 min-h-32">
            {feedback ? (
              <div aria-live="polite">
                <p className="text-body">{feedback.text}</p>
                <button type="button" onClick={next} className="mt-3 w-full px-5 py-3 font-mono text-label font-bold tracking-[0.15em] uppercase sm:w-auto" style={{ background: "var(--game-accent)", color: "var(--game-accent-ink)" }}>
                  {idx === 9 ? "See verdict →" : "Next packet →"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => decide(false)} className="px-4 py-4 font-mono text-label font-bold tracking-[0.2em] uppercase transition-transform hover:-translate-y-0.5 motion-reduce:hover:translate-y-0" style={{ background: "var(--accent)", color: "var(--accent-ink)" }}>
                  ✓ Allow
                </button>
                <button type="button" onClick={() => decide(true)} className="border px-4 py-4 font-mono text-label font-bold tracking-[0.2em] uppercase transition-transform hover:-translate-y-0.5 motion-reduce:hover:translate-y-0" style={{ borderColor: "var(--recruiter)", color: "var(--recruiter)" }}>
                  ✕ Block
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-5 w-full max-w-3xl border p-5" style={{ borderColor: "var(--game-accent)" }} aria-live="polite">
          <p className="font-display text-h3 font-semibold">Shift over — {score}/10 correct. Grade {grade}</p>
          <p className="mt-1 text-muted">
            Lesson: security is judgement under uncertainty — block everything and users leave,
            allow everything and attackers move in. Touheed studies this side too (cybersecurity,
            Kali Linux) — <a href="#skills" className="underline" style={{ color: "var(--game-accent)" }}>see Epoch 05</a>.
          </p>
          <button type="button" onClick={reset} className="mt-3 border border-line px-4 py-2 font-mono text-label tracking-[0.15em] uppercase">↺ Play again</button>
        </div>
      )}
    </div>
  );
}
