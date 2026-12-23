"use client";

import type { ClarityResult, TrainingControls as Controls } from "@/lib/clarity";

/**
 * The four GAN training controls, stacked directly below the sample
 * panel (prototype layout): label + explanation left, slider middle,
 * value right. Illustrative model — see lib/clarity.ts. Native range
 * inputs keep keyboard/screen-reader support for free.
 */

const SLIDERS: { key: keyof Controls; label: string; hint: string }[] = [
  {
    key: "gradientFlow",
    label: "Gradient flow",
    hint: "How strongly the Discriminator's feedback reaches the Generator. Low = vanishing gradients.",
  },
  {
    key: "learningRate",
    label: "Learning rate",
    hint: "Step size. Too low undertrains; too high destabilises. Sweet spot ≈ 0.65.",
  },
  {
    key: "latentDimension",
    label: "Latent dimension (z)",
    hint: "Size of the noise vector. Low = blurry & simple, high = detailed samples.",
  },
  {
    key: "temperature",
    label: "Sampling temperature",
    hint: "Randomness at generation. Low = clean and repetitive, high = diverse and noisy.",
  },
];

export default function TrainingControls({
  controls,
  onChange,
  clarity,
  status,
}: {
  controls: Controls;
  onChange: (next: Controls) => void;
  clarity: ClarityResult["clarity"];
  status: ClarityResult["status"];
}) {
  return (
    <div className="border border-line bg-surface/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-mono text-label tracking-[0.3em] uppercase">
          Training controls
          <span className="ml-3 tracking-normal text-muted normal-case">
            tune the run — watch noise become samples
          </span>
        </p>
        <p className="font-mono text-sm" aria-live="polite">
          <span className="font-semibold text-accent">{clarity}%</span>{" "}
          <span className="tracking-widest text-muted uppercase">{status}</span>
        </p>
      </div>

      {/* Clarity meter */}
      <div
        role="meter"
        aria-label="Sample clarity"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clarity}
        aria-valuetext={`${clarity} percent, ${status.toLowerCase()}`}
        className="mt-3 h-1.5 w-full border border-line bg-bg"
      >
        <div
          className="h-full bg-accent transition-[width] duration-150"
          style={{ width: `${clarity}%` }}
        />
      </div>

      <div className="mt-2 divide-y divide-line/60">
        {SLIDERS.map(({ key, label, hint }) => (
          <div
            key={key}
            className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_3rem]"
          >
            <div className="min-w-0">
              <label
                htmlFor={`control-${key}`}
                className="font-mono text-label tracking-widest uppercase"
              >
                {label}
              </label>
              <p id={`hint-${key}`} className="mt-0.5 text-sm text-muted">
                {hint}
              </p>
            </div>
            <span className="text-right font-mono text-sm text-accent sm:order-3">
              {controls[key].toFixed(2)}
            </span>
            <input
              id={`control-${key}`}
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={controls[key]}
              aria-describedby={`hint-${key}`}
              onChange={(e) => onChange({ ...controls, [key]: Number(e.target.value) })}
              className="lab-slider col-span-2 w-full sm:order-2 sm:col-span-1"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
