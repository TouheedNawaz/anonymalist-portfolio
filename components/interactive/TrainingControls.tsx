"use client";

import {
  READOUTS,
  type ClarityResult,
  type TrainingControls as Controls,
} from "@/lib/clarity";

/**
 * The four GAN training controls + Sample Clarity meter (Epoch 00).
 * Illustrative model — see lib/clarity.ts. Native range inputs keep
 * keyboard/screen-reader support for free; readouts are mono lab labels.
 */

const SLIDERS: {
  key: keyof Controls;
  label: string;
  hint: string;
}[] = [
  {
    key: "gradientFlow",
    label: "Gradient flow",
    hint: "Low = vanishing gradients, samples stay noise.",
  },
  {
    key: "learningRate",
    label: "Learning rate",
    hint: "Sweet spot converges — push too far and training destabilises.",
  },
  {
    key: "latentDimension",
    label: "Latent dimension (z)",
    hint: "Larger latent vector, more detailed samples.",
  },
  {
    key: "temperature",
    label: "Sampling temperature",
    hint: "Low = clean and repetitive, high = diverse and noisy.",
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
    <div className="border border-line bg-surface/60 p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-label tracking-[0.3em] text-muted uppercase">
          Training controls · illustrative
        </p>
        <p className="font-mono text-sm" aria-live="polite">
          Sample clarity <span className="font-semibold text-accent">{clarity}%</span>{" "}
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
        className="mt-3 h-2 w-full border border-line bg-bg"
      >
        <div
          className="h-full bg-accent transition-[width] duration-150"
          style={{ width: `${clarity}%` }}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {SLIDERS.map(({ key, label, hint }) => (
          <div key={key}>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor={`control-${key}`}
                className="font-mono text-label tracking-widest uppercase"
              >
                {label}
              </label>
              <span className="font-mono text-sm text-accent">
                {READOUTS[key](controls[key])}
              </span>
            </div>
            <input
              id={`control-${key}`}
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={controls[key]}
              aria-describedby={`hint-${key}`}
              onChange={(e) => onChange({ ...controls, [key]: Number(e.target.value) })}
              className="lab-slider mt-2 w-full"
            />
            <p id={`hint-${key}`} className="mt-1 text-sm text-muted">
              {hint}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
