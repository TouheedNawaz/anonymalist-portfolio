/** Shared Epoch section heading: mono eyebrow + display title + note. */
export default function SectionHeading({
  epoch,
  label,
  heading,
  note,
  id,
}: {
  epoch: string;
  label: string;
  heading: React.ReactNode;
  note?: string;
  id: string;
}) {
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
