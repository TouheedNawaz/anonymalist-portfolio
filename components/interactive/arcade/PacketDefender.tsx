"use client";

import { useState } from "react";

/**
 * Packet Defender — cybersecurity judgement game.
 * 10 packets, allow or block. Blocking real users costs trust;
 * letting attacks through costs network health.
 */

interface Packet {
  label: string;
  detail: string;
  attack: boolean;
  tell: string;
}

const PACKETS: Packet[] = [
  { label: "HTTPS login — known user, usual city", detail: "TLS 1.3 · normal rate · correct password first try", attack: false, tell: "Boring is good: known device, normal behaviour." },
  { label: "“Your bank account is locked!!” email link", detail: "Sender: bank-secure-login.example · urgent tone · asks for PIN", attack: true, tell: "Phishing: lookalike domain + urgency + credential ask." },
  { label: "1,000 port probes in 10 seconds", detail: "Same IP sweeping ports 21, 22, 23, 80, 443, 3389…", attack: true, tell: "Port scan: reconnaissance before an attack." },
  { label: "API request with valid key, normal quota", detail: "GET /v1/projects · 200s all week · steady rate", attack: false, tell: "Legit API traffic: authenticated, predictable." },
  { label: "500 failed logins, one account, 2 minutes", detail: "Password list pattern · rotating user-agents", attack: true, tell: "Brute force / credential stuffing." },
  { label: "Software update from vendor CDN", detail: "Signed package · checksum matches · scheduled window", attack: false, tell: "Signed + verified checksum = trust it." },
  { label: "Search box input: ' OR 1=1 --", detail: "SQL metacharacters in a login form field", attack: true, tell: "SQL injection attempt — classic, still works on lazy code." },
  { label: "Grandma video-calling family, Sunday 11am", detail: "Known contact · usual time · usual device", attack: false, tell: "Block this and trust tanks. Real users look like this." },
  { label: "“Invoice.pdf.exe” attachment from stranger", detail: "Double extension · executable · no prior contact", attack: true, tell: "Malware delivery: double extension is the oldest trick." },
  { label: "New employee, first login, IT-provisioned laptop", detail: "MFA passed · office network · helpdesk ticket exists", attack: false, tell: "New ≠ malicious: MFA + managed device + paper trail." },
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

  return (
    <div>
      <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-label tracking-[0.15em] uppercase" aria-live="polite">
        <span>Packet <strong style={{ color: "var(--game-accent)" }}>{Math.min(idx + 1, 10)}/10</strong></span>
        <span>Score <strong style={{ color: "var(--game-accent)" }}>{score}</strong></span>
        <span>Network health <strong style={{ color: health < 60 ? "var(--recruiter)" : "var(--game-accent)" }}>{health}%</strong></span>
        <span>User trust <strong style={{ color: trust < 60 ? "var(--recruiter)" : "var(--game-accent)" }}>{trust}%</strong></span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3" aria-hidden>
        <div className="h-2.5 border border-line"><div className="h-full transition-all duration-500" style={{ width: `${health}%`, background: "var(--game-accent)" }} /></div>
        <div className="h-2.5 border border-line"><div className="h-full bg-accent transition-all duration-500" style={{ width: `${trust}%` }} /></div>
      </div>

      {!done ? (
        <>
          <div className="mt-5 border p-5" style={{ borderColor: "var(--game-accent)" }}>
            <p className="font-mono text-label tracking-[0.2em] text-muted uppercase">Incoming packet {idx + 1} — allow or block?</p>
            <p className="mt-2 font-display text-h3 font-semibold">{pkt.label}</p>
            <p className="mt-1 font-mono text-sm text-muted">{pkt.detail}</p>
          </div>
          {feedback ? (
            <div aria-live="polite">
              <p className="mt-4 text-body">{feedback.text}</p>
              <button type="button" onClick={next} className="mt-3 px-5 py-2.5 font-mono text-label font-bold tracking-[0.15em] uppercase" style={{ background: "var(--game-accent)", color: "var(--game-accent-ink)" }}>
                {idx === 9 ? "See verdict →" : "Next packet →"}
              </button>
            </div>
          ) : (
            <div className="mt-4 flex gap-3">
              <button type="button" onClick={() => decide(false)} className="border px-6 py-3 font-mono text-label font-bold tracking-[0.15em] uppercase" style={{ borderColor: "var(--game-accent)", color: "var(--game-accent)" }}>
                ✓ Allow
              </button>
              <button type="button" onClick={() => decide(true)} className="px-6 py-3 font-mono text-label font-bold tracking-[0.15em] uppercase" style={{ background: "var(--recruiter)", color: "#10110e" }}>
                ⛔ Block
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-5 border p-5" style={{ borderColor: "var(--game-accent)" }} aria-live="polite">
          <p className="font-display text-h3 font-semibold">Shift over — {score}/10 correct. Grade {grade}</p>
          <p className="mt-1 text-muted">
            Lesson: security is judgement under uncertainty — block everything and users leave,
            allow everything and attackers move in. Touheed studies this side too (cybersecurity,
            Kali Linux) — <a href="#skills" className="underline" style={{ color: "var(--game-accent)" }}>see Epoch 07</a>.
          </p>
          <button type="button" onClick={reset} className="mt-3 border border-line px-4 py-2 font-mono text-label tracking-[0.15em] uppercase">↺ Play again</button>
        </div>
      )}
    </div>
  );
}
