import RecruiterCTA from "@/components/mode/RecruiterCTA";

/**
 * Epoch 00 — Hero (scaffold version).
 * Proves the design tokens, fonts, mode flip and responsive layout.
 * Training controls + noise-to-samples visual land in the interactions step.
 */
export default function Home() {
  return (
    <section className="bg-graph-grid">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-32">
        <p className="font-mono text-label tracking-[0.3em] text-muted uppercase">
          Epoch 00 · Latent Space Lab
        </p>

        <p className="font-mono text-sm text-muted">
          <span className="text-accent">anonymalist@latent-space</span>:~$ whoami
        </p>

        <h1 className="max-w-5xl font-display text-hero leading-[0.95] font-semibold tracking-tight">
          I <em className="font-serif font-normal italic">imagine</em> in noise,
          <br />
          then prove it&apos;s <em className="font-serif font-normal italic">real</em>.
        </h1>

        <p className="max-w-2xl text-body text-muted">
          Md. Touheed Nawaz — developer &amp; AI engineer, problem solver, and co-author
          on a published research paper. Final-year GAN image generation for MNIST and
          CelebA, real-world systems, and animated shorts. This portfolio is the training
          run.
        </p>

        <div>
          <RecruiterCTA />
        </div>

        <dl className="grid max-w-3xl grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3">
          {[
            ["Generator", "Creative, visual, animated"],
            ["Discriminator", "Metrics, architecture, proof"],
            ["z → AnonyMalist", "Noise in, identity out"],
          ].map(([term, detail]) => (
            <div key={term} className="bg-bg p-4">
              <dt className="font-mono text-label tracking-[0.2em] text-accent uppercase">
                {term}
              </dt>
              <dd className="mt-1 text-sm text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
