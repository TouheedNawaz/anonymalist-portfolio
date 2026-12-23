/**
 * Epoch 01 — Identity. Known facts only; anything Touheed has not
 * supplied (location, availability, links) is absent, not invented.
 * Mode-aware via design tokens; the stamp only appears in
 * Discriminator mode (CSS-gated in globals.css).
 */
export default function Identity() {
  const facts: [string, React.ReactNode][] = [
    ["Name", "Md. Touheed Nawaz"],
    ["Tag", "AnonyMalist — used everywhere"],
    ["Role", "Developer + AI engineer"],
    [
      "Education",
      "B.Tech Information Technology — Bengal Institute of Technology, Kolkata · CGPA 7.5 · 2022–2026",
    ],
    [
      "Research",
      "Co-author — “Generation and Detection of GAN Generated Images using ML and DL” (Springer-indexed conference, 2025)",
    ],
    [
      "Final year",
      "DCGAN on MNIST (50 epochs), then SABNet GAN-generated face detection — 99.94% test accuracy",
    ],
    [
      "Beyond code",
      "Internal college hackathon · technical content contributor · Tech-Fest event coordinator · mentor for OOP, DSA and Maths",
    ],
    [
      "Also makes",
      <>
        Vertical animated shorts (Epoch{" "}
        <span className="only-generator">06</span>
        <span className="only-discriminator">05</span>)
      </>,
    ],
  ];

  return (
    <section
      id="identity"
      aria-labelledby="identity-heading"
      className="border-t border-line"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <p className="font-mono text-label tracking-[0.3em] text-muted uppercase">
          Epoch 01 · Identity
        </p>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2
              id="identity-heading"
              className="max-w-3xl font-display text-h2 leading-tight font-semibold tracking-tight"
            >
              Md. Touheed Nawaz, aka{" "}
              <em className="font-serif font-normal italic">AnonyMalist</em>
            </h2>
            <p className="mt-5 max-w-2xl text-body text-muted">
              A problem solver and good thinker who loves building cool things with code
              to solve real-world problems. The generator side imagines — animated shorts,
              experiments, play. The discriminator side verifies — research, systems,
              proof. This site is both, because that is how the work actually happens.
            </p>
            <p className="mt-6 font-mono text-sm text-muted">
              <span className="text-accent">anonymalist@latent-space</span>:~$ ./identify
              --mode=both
            </p>
            <p className="only-discriminator mt-6 inline-block rotate-[-3deg] border-2 border-accent px-3 py-1.5 font-mono text-label font-semibold tracking-[0.25em] text-accent uppercase">
              Identity ✓ Real
            </p>
          </div>

          <dl className="h-fit border border-line">
            {facts.map(([term, detail], i) => (
              <div
                key={term}
                className={`grid grid-cols-[7.5rem_1fr] gap-3 px-4 py-3 ${
                  i > 0 ? "border-t border-line" : ""
                }`}
              >
                <dt className="font-mono text-label tracking-[0.2em] text-accent uppercase">
                  {term}
                </dt>
                <dd className="text-sm">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
