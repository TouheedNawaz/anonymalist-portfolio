"use client";

/** Print / save-as-PDF for the /resume route. */
export default function ResumePrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="border border-accent px-4 py-2 font-mono text-label tracking-[0.2em] text-accent uppercase transition-colors hover:bg-accent hover:text-accent-ink print:hidden"
    >
      Print / save as PDF
    </button>
  );
}
