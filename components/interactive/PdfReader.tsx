"use client";

import { useEffect, useRef } from "react";

/**
 * Designed in-portfolio PDF reader: a lab container/box carrying the
 * original document, readable in its original form without leaving
 * the site. Header bar with title, Download + Open-in-new-tab +
 * Close; the PDF itself scrolls inside the box. On small screens
 * (where embedded PDF viewers are unreliable) the Open/Download
 * actions stay prominent above the frame.
 */
export default function PdfReader({
  title,
  src,
  downloadHref,
  onClose,
}: {
  title: string;
  /** Inline PDF URL, e.g. /paper.pdf */
  src: string;
  /** Attachment URL, e.g. /paper.pdf?download=1 */
  downloadHref: string;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      restoreFocusRef.current?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="flex h-[92dvh] w-full max-w-5xl flex-col border border-accent/60 bg-surface shadow-[0_0_60px_-12px_var(--accent)] sm:h-[88dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Reader chrome */}
        <div className="flex flex-wrap items-center gap-2 border-b border-line bg-bg px-3 py-2.5 sm:px-4">
          <p className="min-w-0 flex-1 truncate font-mono text-label tracking-[0.18em] uppercase">
            <span aria-hidden className="mr-2 text-accent">
              ●
            </span>
            {title}
          </p>
          <a
            href={downloadHref}
            download
            className="border border-line px-3 py-2 font-mono text-label tracking-[0.15em] uppercase transition-colors hover:border-accent hover:text-accent"
          >
            ↓ Download PDF
          </a>
          <a
            href={src}
            target="_blank"
            rel="noreferrer"
            className="border border-line px-3 py-2 font-mono text-label tracking-[0.15em] uppercase transition-colors hover:border-accent hover:text-accent"
          >
            Open ↗
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close reader"
            className="bg-accent px-3 py-2 font-mono text-label font-bold tracking-[0.15em] text-accent-ink uppercase"
          >
            ✕ Close
          </button>
        </div>

        <p className="border-b border-line px-3 py-2 text-sm text-muted sm:hidden">
          Reading on a small screen? Use{" "}
          <a href={src} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4">
            Open ↗
          </a>{" "}
          or Download for the full original PDF.
        </p>

        <iframe
          src={`${src}#toolbar=1&navpanes=0&view=FitH`}
          title={title}
          className="min-h-0 w-full flex-1 bg-white"
        />
      </div>
    </div>
  );
}
