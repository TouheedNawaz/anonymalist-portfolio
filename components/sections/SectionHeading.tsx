"use client";

import { useModeStore } from "@/lib/mode-store";
import { epochForSection } from "@/lib/sections";

/**
 * Shared Epoch section heading: mono eyebrow + display title + note.
 * The epoch number is mode-aware: Discriminator drops the Playground,
 * so sections after it renumber (Research 04 → 03, Contact 08 → 07).
 * Pass `sectionId` and the number is derived from lib/sections.ts.
 */
export default function SectionHeading({
  sectionId,
  label,
  heading,
  note,
  id,
}: {
  sectionId: string;
  label: string;
  heading: React.ReactNode;
  note?: string;
  id: string;
}) {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const epoch = epochForSection(sectionId, hydrated ? mode : "generator");

  return (
    <div>
      <p className="flex items-center gap-3 font-mono text-label tracking-[0.3em] text-accent uppercase">
        <span aria-hidden className="inline-block h-px w-8 bg-accent" />
        Epoch {epoch} · {label}
      </p>
      <h2
        id={id}
        className="mt-4 max-w-3xl font-display text-h2 leading-tight font-semibold tracking-tight"
      >
        {heading}
      </h2>
      {note ? <p className="mt-4 max-w-2xl text-body text-muted">{note}</p> : null}
    </div>
  );
}
