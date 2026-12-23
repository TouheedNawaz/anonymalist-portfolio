"use client";

import { useMemo, useState } from "react";
import RecruiterCTA from "@/components/mode/RecruiterCTA";
import SampleGrid from "@/components/interactive/SampleGrid";
import TrainingControls from "@/components/interactive/TrainingControls";
import {
  computeClarity,
  DEFAULT_CONTROLS,
  type TrainingControls as Controls,
} from "@/lib/clarity";
import { useModeStore } from "@/lib/mode-store";
import { PROJECTS } from "@/content/projects";

/**
 * Epoch 00 — Hero.
 * Generator: headline + live training controls driving the sample grid.
 * Discriminator: proof-first panel from the same data (projects count,
 * paper status, anchors) with the REAL stamp motif.
 * Before hydration both variants are CSS-gated by [data-mode] so the
 * pre-paint theme never flashes the wrong hero.
 */
export default function Hero() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const [controls, setControls] = useState<Controls>(DEFAULT_CONTROLS);
  const { clarity, status } = useMemo(() => computeClarity(controls), [controls]);

  const showDiscriminator = hydrated && mode === "discriminator";

  return (
    <section id="hero" className="bg-graph-grid">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <p className="font-mono text-label tracking-[0.3em] text-muted uppercase">
          Epoch 00 · Latent Space Lab
        </p>
        <p className="mt-4 font-mono text-sm text-muted">
          <span className="text-accent">anonymalist@latent-space</span>:~$ whoami
        </p>

        {showDiscriminator ? (
          <DiscriminatorHero />
        ) : (
          <>
            <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <h1 className="font-display text-hero leading-[0.95] font-semibold tracking-tight">
                  I <em className="font-serif font-normal italic">imagine</em> in noise,
                  <br />
                  then prove it&apos;s{" "}
                  <em className="font-serif font-normal italic">real</em>.
                </h1>
                <p className="mt-6 max-w-2xl text-body text-muted">
                  Md. Touheed Nawaz — developer &amp; AI engineer, problem solver, and
                  co-author on a published research paper. Final-year GAN image generation
                  for MNIST and CelebA, real-world systems, and animated shorts. This
                  portfolio is the training run — try the controls.
                </p>
                <div className="mt-8">
                  <RecruiterCTA />
                </div>
              </div>

              <figure className="border border-line bg-bg/70 p-4">
                <SampleGrid clarity={clarity} />
                <figcaption className="mt-3 flex flex-wrap justify-between gap-2 font-mono text-label tracking-widest text-muted uppercase">
                  <span>Fig. 00 — generated samples</span>
                  <span>
                    z → <span className="text-accent">AnonyMalist</span>
                  </span>
                </figcaption>
              </figure>
            </div>

            <div className="mt-10">
              <TrainingControls
                controls={controls}
                onChange={setControls}
                clarity={clarity}
                status={status}
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/** Proof-first hero: same facts, zero play. Anchors only — no dead links. */
function DiscriminatorHero() {
  const realWorld = PROJECTS.filter((p) => p.category === "real-world").length;
  const creative = PROJECTS.filter((p) => p.category === "creative").length;

  const proof: [string, string, string][] = [
    ["Research", "Co-author, published paper — details in Epoch 04", "#research"],
    [
      "Real-world systems",
      `${realWorld} GAN systems (MNIST, CelebA) — Epoch 02`,
      "#experiments",
    ],
    ["Creative", `${creative} animated-shorts practice — Epoch 06`, "#lab"],
    ["Contact", "Epoch 08 — reach Touheed directly", "#contact"],
  ];

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <h1 className="font-display text-hero leading-[0.95] font-semibold tracking-tight">
            Md. Touheed Nawaz
          </h1>
          <p className="mt-3 font-mono text-sm tracking-widest text-muted uppercase">
            aka AnonyMalist · Developer + AI Engineer
          </p>
        </div>
        <p
          aria-label="Verdict: real, verified"
          className="rotate-[-4deg] border-2 border-accent px-4 py-2 font-mono text-sm font-semibold tracking-[0.25em] text-accent uppercase"
        >
          Real ✓ Verified
        </p>
      </div>

      <p className="mt-6 max-w-2xl text-body text-muted">
        Problem solver who builds cool things with code to solve real-world problems. The
        60-second version: published research, final-year GAN systems, and a creative
        practice — evidence below, no noise.
      </p>

      <ul className="mt-8 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2">
        {proof.map(([term, detail, href]) => (
          <li key={term} className="bg-bg">
            <a href={href} className="block p-4 transition-colors hover:bg-surface">
              <span className="font-mono text-label tracking-[0.2em] text-accent uppercase">
                {term} →
              </span>
              <span className="mt-1 block text-sm text-muted">{detail}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <RecruiterCTA />
      </div>
    </div>
  );
}
