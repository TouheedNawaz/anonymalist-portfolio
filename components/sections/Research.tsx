"use client";

import { useState } from "react";
import SectionHeading from "@/components/sections/SectionHeading";

/**
 * Epoch 04 — Research (Epoch 03 in Discriminator, which has no Playground).
 * Real facts from Touheed's resume: title, peer-reviewed status,
 * Springer-indexed conference, 2025, co-author. Abstract, exact
 * contribution and link remain labelled placeholders.
 */

const BIBTEX = `@inproceedings{nawaz2025gan,
  title     = {Generation and Detection of GAN Generated Images using ML and DL},
  author    = {Md. Touheed Nawaz and co-authors (placeholder — full author list to be added)},
  booktitle = {Springer-indexed conference (placeholder — exact venue to be added)},
  year      = {2025}
}`;

const ROWS: [string, string, boolean][] = [
  ["Role", "Co-author", false],
  ["Status", "Published · peer-reviewed", false],
  ["Title", "Generation and Detection of GAN Generated Images using ML and DL", false],
  ["Venue · Year", "Springer-indexed conference · 2025", false],
  ["Abstract", "Placeholder — abstract to be added", true],
  ["His contribution", "Placeholder — contribution to be added", true],
  ["Link / DOI", "Placeholder — link to be added", true],
];

export default function Research() {
  const [copied, setCopied] = useState(false);

  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(BIBTEX);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = BIBTEX;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-t border-line"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <SectionHeading
          id="research-heading"
          sectionId="research"
          label="Research"
          heading={
            <>
              Published, peer-reviewed,{" "}
              <em className="font-serif font-normal text-accent italic">verified.</em>
            </>
          }
          note="Co-author on a peer-reviewed paper at a Springer-indexed conference (2025). Abstract, contribution and link are still being added — marked placeholder, never invented."
        />

        <div className="relative mt-8 border border-line bg-surface/60">
          <span className="only-discriminator absolute top-4 right-4 rotate-[-3deg] border-2 border-accent px-3 py-1.5 font-mono text-label font-semibold tracking-[0.25em] text-accent uppercase">
            Real ✓ Verified
          </span>
          <dl>
            {ROWS.map(([term, detail, placeholder], i) => (
              <div
                key={term}
                className={`grid grid-cols-1 gap-1 px-4 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-4 ${
                  i > 0 ? "border-t border-line" : ""
                }`}
              >
                <dt className="font-mono text-label tracking-[0.2em] text-accent uppercase">
                  {term}
                </dt>
                <dd className={placeholder ? "text-muted italic" : "font-medium"}>
                  {detail}
                  {placeholder ? (
                    <span className="ml-2 border border-dashed border-line px-1.5 py-0.5 align-middle font-mono text-[0.65rem] tracking-widest uppercase not-italic">
                      Placeholder
                    </span>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center gap-3 border-t border-line px-4 py-3.5">
            <button
              type="button"
              onClick={copyCitation}
              className="border border-line px-4 py-2 font-mono text-label tracking-[0.2em] uppercase transition-colors hover:border-accent hover:text-accent"
            >
              {copied ? "Copied ✓" : "Copy BibTeX citation"}
            </button>
            <span className="text-sm text-muted">
              Title and year are real; full author list and exact venue still to be added.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
