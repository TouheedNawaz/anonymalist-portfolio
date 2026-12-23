"use client";

import SectionHeading from "@/components/sections/SectionHeading";
import { useModeStore } from "@/lib/mode-store";

/**
 * Epoch 04 — How I Think (Discriminator only; Touheed removed it
 * from Generator 2026-12-23). Unmounts in Generator; the
 * `only-discriminator` class hides it pre-hydration there.
 * Touheed's own framing: problem solver, good thinker, builds cool
 * things with code to solve real-world problems. The generator /
 * discriminator loop as a working method. No invented metrics.
 */

const STEPS = [
  {
    n: "01",
    title: "Understand the problem",
    body: "Before code: what is actually broken, for whom, and what would 'solved' look like? A problem solver first, a coder second.",
  },
  {
    n: "02",
    title: "Design the system",
    body: "Sketch the whole system before the parts — data, components, failure modes. System design is where real-world problems are won or lost.",
  },
  {
    n: "03",
    title: "Generate — build it",
    body: "The generator side: imagine the solution and build it. Models, systems, tools — cool things with code, shipped, not just described.",
  },
  {
    n: "04",
    title: "Discriminate — verify it",
    body: "The discriminator side: attack your own work like a reviewer. Does it hold up? Evidence over claims, always — that's the research training.",
  },
  {
    n: "05",
    title: "Ship and iterate",
    body: "Real users, real feedback, next epoch. Every version is a training step: measure, adjust, generate again — better.",
  },
];

export default function HowIThink() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  if (hydrated && mode === "generator") return null;

  return (
    <section
      id="thinking"
      aria-labelledby="thinking-heading"
      className="only-discriminator border-t border-line"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <SectionHeading
          id="thinking-heading"
          sectionId="thinking"
          label="How I Think"
          heading={
            <>
              Generate. Discriminate.{" "}
              <em className="font-serif font-normal text-accent italic">Repeat.</em>
            </>
          }
          note="A problem solver and good thinker who loves building cool things with code to solve real-world problems. This loop is the method — it's also how this portfolio works."
        />

        <ol className="mt-8 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step) => (
            <li key={step.n} className="bg-bg p-5">
              <p className="font-mono text-label tracking-[0.3em] text-accent">
                STEP {step.n}
              </p>
              <h3 className="mt-3 font-display text-lg leading-snug font-semibold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
