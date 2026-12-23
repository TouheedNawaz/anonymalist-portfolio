"use client";

import { useState } from "react";
import SectionHeading from "@/components/sections/SectionHeading";
import PdfReader from "@/components/interactive/PdfReader";

/**
 * Epoch 04 — Research (Epoch 03 in Discriminator, which has no Playground).
 * Title, authors and abstract are verified from the original paper
 * PDF Touheed supplied (2026-12-23) — note the paper's real title
 * differs from the shorter title on his resume. Venue/year/status
 * from his resume. His exact contribution and DOI remain labelled
 * placeholders (the paper does not state them). The full original
 * paper is readable/downloadable in the reader box below.
 */

const PAPER_TITLE =
  "Detection of GAN-Generated Images Using Machine Learning and Deep Learning: A Comprehensive Survey";

const PAPER_AUTHORS =
  "Uzma Imtiaz, Md. Touheed Nawaz, Syed Tausif Ahmad, Yubraj Sharma, Alisha Mahmood and Debjit Das";

const PAPER_ABSTRACT =
  "The swift progress of Generative Artificial Intelligence has expanded the applications of image processing to a great extent. Currently, Generative Adversarial Network or GAN is one of the most striking breakthroughs in creating extremely realistic images. They can generate as well as detect images which are achieved by using an adversarial process which is quite dynamic. System quality attributes like fidelity, controllability and diversity of GANs have facilitated applications like medical imaging, data transformation and creative design. But what started as an innovation slowly turned into a source of danger. At present GANs are being overly used in generating visuals which are fake, posing serious threats to security, privacy and fading trust in digital media. Therefore, this paper presents a survey of GAN based image generation and detection methods. This paper also reviews GAN architectures from basic convolutional networks to advanced ones like ProGAN and StyleGAN. Detection strategies like transformer based classifiers and hybrid feature approaches have also been evaluated in this paper. Different methodologies, strengths and limitations have been organized into a coherent framework and evaluated. This paper also reviews evolving patterns between synthesis and detection and identifies the research gaps like robustness and generalization.";

const BIBTEX = `@inproceedings{imtiaz2025detection,
  title     = {Detection of GAN-Generated Images Using Machine Learning and Deep Learning: A Comprehensive Survey},
  author    = {Uzma Imtiaz and Md. Touheed Nawaz and Syed Tausif Ahmad and Yubraj Sharma and Alisha Mahmood and Debjit Das},
  booktitle = {Springer-indexed conference (placeholder — exact venue to be added)},
  year      = {2025}
}`;

const ROWS: [string, string, boolean][] = [
  ["Role", "Co-author", false],
  ["Status", "Published · peer-reviewed", false],
  ["Title", PAPER_TITLE, false],
  ["Authors", PAPER_AUTHORS, false],
  ["Venue · Year", "Springer-indexed conference · 2025", false],
  ["Abstract", PAPER_ABSTRACT, false],
  ["His contribution", "Placeholder — contribution to be added", true],
  ["Link / DOI", "Placeholder — link to be added", true],
];

/** Insert the Read/Download slot right after "His contribution". */
const SLOT_AFTER = ROWS.findIndex(([term]) => term === "His contribution");

export default function Research() {
  const [copied, setCopied] = useState(false);
  const [readerOpen, setReaderOpen] = useState(false);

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
          note="Co-author on a peer-reviewed paper at a Springer-indexed conference (2025). Title, authors and abstract below are from the original paper — read or download the whole thing right here. Contribution and DOI are still being added, marked placeholder, never invented."
        />

        <div className="relative mt-8 border border-line bg-surface/60">
          <span className="only-discriminator absolute top-4 right-4 rotate-[-3deg] border-2 border-accent px-3 py-1.5 font-mono text-label font-semibold tracking-[0.25em] text-accent uppercase">
            Real ✓ Verified
          </span>
          <dl>
            {ROWS.map(([term, detail, placeholder], i) => (
              <div key={term} className="contents">
                <div
                  className={`grid grid-cols-1 gap-1 px-4 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-4 ${
                    i > 0 ? "border-t border-line" : ""
                  }`}
                >
                  <dt className="font-mono text-label tracking-[0.2em] text-accent uppercase">
                    {term}
                  </dt>
                  <dd
                    className={
                      placeholder
                        ? "text-muted italic"
                        : term === "Abstract"
                          ? "max-w-3xl text-sm leading-relaxed"
                          : "font-medium"
                    }
                  >
                    {detail}
                    {placeholder ? (
                      <span className="ml-2 border border-dashed border-line px-1.5 py-0.5 align-middle font-mono text-[0.65rem] tracking-widest uppercase not-italic">
                        Placeholder
                      </span>
                    ) : null}
                  </dd>
                </div>

                {i === SLOT_AFTER ? (
                  <div className="grid grid-cols-1 gap-2 border-t border-line bg-bg/60 px-4 py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                    <p className="font-mono text-label tracking-[0.2em] text-accent uppercase">
                      Full paper
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setReaderOpen(true)}
                        aria-haspopup="dialog"
                        className="min-h-11 bg-accent px-5 py-2.5 font-mono text-label font-bold tracking-[0.18em] text-accent-ink uppercase transition-transform hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
                      >
                        ▸ Read the research paper
                      </button>
                      <a
                        href="/paper.pdf?download=1"
                        download
                        className="inline-flex min-h-11 items-center border border-line px-5 py-2.5 font-mono text-label tracking-[0.18em] uppercase transition-colors hover:border-accent hover:text-accent"
                      >
                        ↓ Download PDF
                      </a>
                      <span className="text-sm text-muted">
                        Original paper, 10 pages — readable here in its original form.
                      </span>
                    </div>
                  </div>
                ) : null}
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
              Title and authors verified from the paper; exact venue and DOI still to be
              added.
            </span>
          </div>
        </div>
      </div>

      {readerOpen ? (
        <PdfReader
          title="Research paper — original PDF"
          src="/paper.pdf"
          downloadHref="/paper.pdf?download=1"
          onClose={() => setReaderOpen(false)}
        />
      ) : null}
    </section>
  );
}
