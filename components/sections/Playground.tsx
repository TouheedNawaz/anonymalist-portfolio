"use client";

import { useMemo, useState } from "react";
import SampleGrid from "@/components/interactive/SampleGrid";
import SectionHeading from "@/components/sections/SectionHeading";

/**
 * Epoch 03 — GAN Playground.
 * Illustrative simulation of a training run: drag the epoch slider and
 * noise tiles (MNIST digits + CelebA faces) resolve while the loss
 * curves settle. Clearly labelled simulated — these are NOT Touheed's
 * real training metrics; his real samples/metrics slot in later.
 */

const W = 520;
const H = 240;
const PAD = { l: 38, r: 12, t: 14, b: 30 };

/** Deterministic illustrative loss curves (seeded wiggle, no randomness). */
function lossAt(kind: "g" | "d", epoch: number): number {
  const t = epoch / 100;
  const wiggle = Math.sin(epoch * 1.7 + (kind === "g" ? 0 : 2.1)) * 0.05 * (1 - t * 0.7);
  if (kind === "g") return 2.3 * Math.exp(-2.6 * t) + 0.72 + wiggle;
  return 0.28 + 0.45 * (1 - Math.exp(-3 * t)) + wiggle * 0.7;
}

function points(kind: "g" | "d"): string {
  const pts: string[] = [];
  for (let e = 0; e <= 100; e += 2) {
    const x = PAD.l + (e / 100) * (W - PAD.l - PAD.r);
    const y = PAD.t + (1 - lossAt(kind, e) / 3.2) * (H - PAD.t - PAD.b);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

function statusFor(epoch: number): string {
  if (epoch < 15) return "Pure noise — generator guessing";
  if (epoch < 40) return "Shapes emerging — discriminator still winning";
  if (epoch < 70) return "Samples recognisable — adversarial balance forming";
  if (epoch < 92) return "Near equilibrium — hard to tell real from generated";
  return "Converged (illustrative) — samples hold up";
}

export default function Playground() {
  const [epoch, setEpoch] = useState(45);
  const clarity = Math.min(96, Math.round(4 + epoch * 0.92));
  const gPts = useMemo(() => points("g"), []);
  const dPts = useMemo(() => points("d"), []);
  const mx = PAD.l + (epoch / 100) * (W - PAD.l - PAD.r);
  const gy = PAD.t + (1 - lossAt("g", epoch) / 3.2) * (H - PAD.t - PAD.b);
  const dy = PAD.t + (1 - lossAt("d", epoch) / 3.2) * (H - PAD.t - PAD.b);

  return (
    <section id="playground" aria-labelledby="playground-heading" className="border-t border-line">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <SectionHeading
          id="playground-heading"
          epoch="03"
          label="GAN Playground"
          heading={
            <>
              Watch noise learn to be{" "}
              <em className="font-serif font-normal text-accent italic">real.</em>
            </>
          }
          note="The same adversarial idea behind the MNIST and CelebA experiments — drag the epoch slider and watch the samples resolve as the losses settle."
        />

        <div className="mt-8 grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
          {/* Samples + epoch slider */}
          <div className="border border-line bg-surface/60">
            <div className="flex items-center justify-between px-4 py-2.5 font-mono text-label tracking-[0.2em] uppercase">
              <span>
                <span aria-hidden className="mr-2 inline-block h-2 w-2 rounded-full bg-accent" />
                Simulated samples — illustrative
              </span>
              <span className="text-muted">z ~ N(0, I)</span>
            </div>
            <SampleGrid clarity={clarity} />
            <div className="flex items-center justify-between px-4 py-2 font-mono text-label tracking-[0.2em] text-muted uppercase">
              <span>Noise</span>
              <span aria-hidden>→</span>
              <span className="text-accent">Samples</span>
            </div>
            <div className="border-t border-line px-4 py-3">
              <div className="flex items-baseline justify-between gap-3">
                <label
                  htmlFor="epoch-slider"
                  className="font-mono text-label tracking-[0.2em] uppercase"
                >
                  Training epoch
                </label>
                <span className="font-mono text-sm text-accent">
                  epoch {epoch} / 100 · clarity {clarity}%
                </span>
              </div>
              <input
                id="epoch-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={epoch}
                onChange={(e) => setEpoch(Number(e.target.value))}
                className="lab-slider w-full"
                aria-describedby="epoch-status"
              />
              <p id="epoch-status" className="text-sm text-muted" aria-live="polite">
                {statusFor(epoch)}
              </p>
            </div>
          </div>

          {/* Loss chart */}
          <div className="border border-line bg-surface/60">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 font-mono text-label tracking-[0.2em] uppercase">
              <span>Loss curves — illustrative</span>
              <span className="flex gap-4 text-muted">
                <span>
                  <span aria-hidden className="mr-1.5 inline-block h-0.5 w-4 bg-accent align-middle" />
                  Generator {lossAt("g", epoch).toFixed(2)}
                </span>
                <span>
                  <span aria-hidden className="mr-1.5 inline-block h-0.5 w-4 bg-recruiter align-middle" />
                  Discriminator {lossAt("d", epoch).toFixed(2)}
                </span>
              </span>
            </div>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="h-auto w-full"
              role="img"
              aria-label={`Illustrative GAN loss curves at epoch ${epoch}: generator loss ${lossAt("g", epoch).toFixed(2)}, discriminator loss ${lossAt("d", epoch).toFixed(2)}`}
            >
              {[0, 1, 2, 3].map((v) => {
                const y = PAD.t + (1 - v / 3.2) * (H - PAD.t - PAD.b);
                return (
                  <g key={v}>
                    <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} stroke="var(--line)" strokeWidth="1" />
                    <text x={PAD.l - 6} y={y + 3} textAnchor="end" fontSize="10" fill="var(--muted)" fontFamily="monospace">
                      {v.toFixed(1)}
                    </text>
                  </g>
                );
              })}
              {[0, 25, 50, 75, 100].map((e) => {
                const x = PAD.l + (e / 100) * (W - PAD.l - PAD.r);
                return (
                  <text key={e} x={x} y={H - 10} textAnchor="middle" fontSize="10" fill="var(--muted)" fontFamily="monospace">
                    {e}
                  </text>
                );
              })}
              <polyline points={dPts} fill="none" stroke="var(--recruiter)" strokeWidth="2" />
              <polyline points={gPts} fill="none" stroke="var(--accent)" strokeWidth="2" />
              <line x1={mx} x2={mx} y1={PAD.t} y2={H - PAD.b} stroke="var(--muted)" strokeDasharray="3 3" strokeWidth="1" />
              <circle cx={mx} cy={gy} r="4.5" fill="var(--accent)" stroke="var(--bg)" strokeWidth="1.5" />
              <circle cx={mx} cy={dy} r="4.5" fill="var(--recruiter)" stroke="var(--bg)" strokeWidth="1.5" />
            </svg>
            <p className="border-t border-line px-4 py-3 text-sm text-muted">
              Simulated for illustration — not Touheed&apos;s real training logs. Real
              samples and metrics from the PyTorch MNIST / CelebA runs will replace
              this when he adds them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
