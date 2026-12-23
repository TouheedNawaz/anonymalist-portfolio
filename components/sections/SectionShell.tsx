import type { EpochSection } from "@/lib/sections";

/**
 * Placeholder shell for an Epoch section that is not built yet.
 * Gives nav / rail / palette a real anchor to land on, and says plainly
 * that the content is coming — never fake content dressed as real.
 * Each shell gets replaced by its real section in a later PR.
 */
export default function SectionShell({ section }: { section: EpochSection }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      className="border-t border-line"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <p className="font-mono text-label tracking-[0.3em] text-muted uppercase">
          Epoch {section.epoch} · {section.label}
        </p>
        <h2
          id={`${section.id}-heading`}
          className="mt-3 max-w-3xl font-display text-h2 leading-tight font-semibold tracking-tight"
        >
          {section.heading}
        </h2>
        <p className="mt-4 max-w-2xl text-body text-muted">{section.note}</p>
        <p className="mt-6 inline-block border border-dashed border-line px-3 py-1.5 font-mono text-label tracking-widest text-muted uppercase">
          Status: <span className="text-accent">training</span> — section under
          construction
        </p>
      </div>
    </section>
  );
}
