import SectionHeading from "@/components/sections/SectionHeading";

/**
 * Epoch 06 — Creative Lab (Epoch 05 in Discriminator).
 * Real fact: Touheed makes vertical animated shorts. Titles, posters,
 * runtimes and links are placeholders he will add gradually — the
 * cards below are labelled slots, not invented films.
 */

const SLOTS = [
  { n: "01", pattern: "noise" },
  { n: "02", pattern: "digits" },
  { n: "03", pattern: "faces" },
] as const;

function PosterPattern({ pattern }: { pattern: (typeof SLOTS)[number]["pattern"] }) {
  if (pattern === "digits") {
    return (
      <div aria-hidden className="grid h-full grid-cols-4 place-items-center p-6 font-mono text-2xl text-accent/70">
        {"3074185296307418".split("").map((d, i) => (
          <span key={i} style={{ opacity: 0.25 + (i % 4) * 0.22 }}>{d}</span>
        ))}
      </div>
    );
  }
  if (pattern === "faces") {
    return (
      <div aria-hidden className="flex h-full flex-col items-center justify-center gap-5 p-6">
        <span className="block h-20 w-20 rounded-full bg-[#b07a56]/80" />
        <span className="block h-14 w-36 rounded-t-full bg-accent/70" />
        <span className="font-mono text-label tracking-[0.3em] text-muted uppercase">z → character</span>
      </div>
    );
  }
  return (
    <div aria-hidden className="grid h-full grid-cols-8 place-items-center p-5 font-mono text-sm text-muted">
      {Array.from({ length: 64 }, (_, i) => (
        <span key={i} style={{ opacity: ((i * 37) % 10) / 12 + 0.15 }}>
          {["·", ":", "+", "*", "#"][(i * 13) % 5]}
        </span>
      ))}
    </div>
  );
}

export default function CreativeLab() {
  return (
    <section id="lab" aria-labelledby="lab-heading" className="border-t border-line">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <SectionHeading
          id="lab-heading"
          sectionId="lab"
          label="Creative Lab"
          heading={
            <>
              The generator,{" "}
              <em className="font-serif font-normal text-accent italic">off the leash.</em>
            </>
          }
          note="Vertical animated shorts — flat-paint characters in lit 3D worlds, directed and rendered with code. Titles, posters and links are being added gradually; the slots below are placeholders."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {SLOTS.map((slot) => (
            <article key={slot.n} className="border border-line bg-surface/60">
              <div className="relative aspect-[9/16] max-h-[26rem] w-full overflow-hidden bg-[#0b0c09]">
                <PosterPattern pattern={slot.pattern} />
                <span className="absolute top-3 left-3 border border-dashed border-line bg-bg/70 px-2 py-1 font-mono text-[0.65rem] tracking-widest text-muted uppercase">
                  Poster placeholder
                </span>
                <span className="absolute right-3 bottom-3 font-mono text-label tracking-[0.25em] text-accent">
                  9:16
                </span>
              </div>
              <div className="border-t border-line px-4 py-3.5">
                <h3 className="font-display font-semibold">
                  Animated short {slot.n} — title placeholder
                </h3>
                <p className="mt-1 text-sm text-muted">
                  Runtime and watch link to be added.
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
