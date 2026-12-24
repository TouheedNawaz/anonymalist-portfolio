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
import { epochForSection } from "@/lib/sections";

/**
 * Epoch 00 — Hero, matched to the agreed Variant A prototype.
 * Generator: headline + buttons + orange glowy recruiter box on the
 * left; simulated MNIST/CelebA sample panel with the training
 * controls directly below it on the right.
 * Discriminator: proof-first panel from the same data.
 * (Prototype labelled the hero "Epoch 01"; production numbering keeps
 * hero = 00, identity = 01 — flagged in the PR for Touheed.)
 */
export default function Hero() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const [controls, setControls] = useState<Controls>(DEFAULT_CONTROLS);
  const { clarity, status } = useMemo(() => computeClarity(controls), [controls]);

  const showDiscriminator = hydrated && mode === "discriminator";

  return (
    <section id="hero" className="bg-graph-grid">
      {/* Compact top padding + extra bottom room so the sample panel,
          all four controls and the floating recruiter pill fit one
          desktop viewport without cropping (Touheed's follow-up). */}
      <div className="mx-auto w-full max-w-7xl px-4 pt-10 pb-28 sm:px-6 sm:pt-12 lg:px-10 lg:pt-10 lg:pb-14">
        {showDiscriminator ? (
          <>
            <p className="font-mono text-label tracking-[0.3em] text-muted uppercase">
              Epoch 00 · Latent Space Lab
            </p>
            <p className="mt-4 font-mono text-sm text-muted">
              <span className="text-accent">anonymalist@latent-space</span>:~$ whoami
            </p>
            <DiscriminatorHero />
          </>
        ) : (
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            {/* Left: identity + actions */}
            <div>
              <p className="flex items-center gap-3 font-mono text-label tracking-[0.3em] text-accent uppercase">
                <span aria-hidden className="inline-block h-px w-8 bg-accent" />
                Latent Space Lab — Epoch 00 · aka AnonyMalist
              </p>

              <h1 className="mt-6 font-display text-[clamp(2.6rem,4.4vw,4.4rem)] leading-[1.02] font-semibold tracking-tight">
                I teach machines
                <br />
                to <em className="font-serif font-normal text-accent italic">imagine.</em>
                <br />
                I build systems
                <br />
                that solve.
              </h1>

              <p className="mt-7 text-body font-semibold">
                Md. Touheed Nawaz — aka AnonyMalist · Developer · AI Engineer · Published
                co-author
              </p>
              <p className="mt-3 max-w-xl text-body text-muted">
                A problem solver and good thinker who loves building cool things with code
                to solve real-world problems — from GANs that generate images to systems
                that detect them.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  data-magnetic
                  href="#experiments"
                  className="inline-flex min-h-12 items-center bg-accent px-6 py-3 font-mono text-sm font-semibold tracking-widest text-accent-ink uppercase transition-transform hover:-translate-y-0.5"
                >
                  Explore experiments →
                </a>
                <a
                  data-magnetic
                  href="#research"
                  className="inline-flex min-h-12 items-center border border-ink/40 px-6 py-3 font-mono text-sm tracking-widest uppercase transition-colors hover:border-accent hover:text-accent"
                >
                  Read the paper
                </a>
              </div>

              <div className="mt-8 max-w-xl">
                <RecruiterCTA />
              </div>

              <p className="mt-8 max-w-xl border border-dashed border-line px-4 py-3 font-mono text-sm text-muted">
                <span className="text-accent">anonymalist@latent-space:~$</span>{" "}
                <span className="text-ink">/anonymalist</span>
                <span className="mt-1 block text-xs">
                  AnonyMalist — the same tag everywhere. Press{" "}
                  <span className="text-accent">/</span> for commands.
                </span>
              </p>
            </div>

            {/* Right: sample panel + controls directly below */}
            <div className="flex flex-col gap-3">
              <figure className="border border-line bg-surface/60">
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2 font-mono text-label tracking-[0.2em] uppercase">
                  <span>
                    <span aria-hidden className="mr-2 text-accent">
                      ●
                    </span>
                    Simulated sample — prototype
                  </span>
                  <span className="text-muted normal-case">z ~ N(0, I)</span>
                </figcaption>
                <SampleGrid clarity={clarity} />
                <div className="flex items-center justify-between border-t border-line px-4 py-1.5 font-mono text-label tracking-[0.25em] uppercase">
                  <span className="text-muted">Noise</span>
                  <span aria-hidden className="text-muted">
                    →
                  </span>
                  <span className="text-accent">Samples</span>
                </div>
              </figure>

              <TrainingControls
                controls={controls}
                onChange={setControls}
                clarity={clarity}
                status={status}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/** Proof-first hero: same facts, zero play. Anchors only — no dead links. */
function DiscriminatorHero() {
  const realWorld = PROJECTS.filter((p) => p.category === "real-world").length;

  const proof: [string, string, string][] = [
    [
      "Research",
      `Co-author, peer-reviewed paper — Springer-indexed conference, 2025 (Epoch ${epochForSection("research", "discriminator")})`,
      "#research",
    ],
    [
      "Real-world systems",
      `${realWorld} GAN systems — DCGAN/MNIST + SABNet face detection at 99.94% accuracy (Epoch 02)`,
      "#experiments",
    ],
    [
      "Education",
      "B.Tech IT, Bengal Institute of Technology Kolkata · CGPA 7.5 · 2022–2026",
      "#identity",
    ],
    [
      "Tech stack",
      `Python · PyTorch · LangGraph · system design · cybersecurity (Epoch ${epochForSection("skills", "discriminator")})`,
      "#skills",
    ],
    [
      "Contact",
      `Epoch ${epochForSection("contact", "discriminator")} — reach Touheed directly`,
      "#contact",
    ],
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
        60-second version: published research, final-year GAN systems, and the stack
        behind them — evidence below, no noise.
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
