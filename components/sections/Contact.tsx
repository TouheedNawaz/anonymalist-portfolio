"use client";

import AsciiPortrait from "@/components/interactive/AsciiPortrait";
import { PORTRAIT_SRC } from "@/content/portrait";
import { useModeStore } from "@/lib/mode-store";
import SectionHeading from "@/components/sections/SectionHeading";

/**
 * Epoch 08 — Contact.
 * Generator: coloured-ASCII portrait, clear image revealed around
 * the cursor/touch. Discriminator: clean verified ID card.
 * GitHub link is real; email / LinkedIn / resume are placeholders
 * Touheed will add gradually. The form does not fake sending —
 * its backend is not connected yet, and it says so.
 */

const PLACEHOLDER_LINKS = ["Email", "LinkedIn", "Resume (PDF)"];

export default function Contact() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const discriminator = hydrated && mode === "discriminator";

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-line">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <SectionHeading
          id="contact-heading"
          epoch="08"
          label="Contact"
          heading={
            discriminator ? (
              <>
                Verified.{" "}
                <em className="font-serif font-normal text-accent italic">Reach him.</em>
              </>
            ) : (
              <>
                Decode the{" "}
                <em className="font-serif font-normal text-accent italic">human.</em>
              </>
            )
          }
          note={
            discriminator
              ? "Md. Touheed Nawaz, aka AnonyMalist — developer and AI engineer. GitHub is live below; email, LinkedIn and resume are being added."
              : "That's Touheed in the noise — move your cursor over him and the sample resolves. Then say hello."
          }
        />

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,26rem)_1fr]">
          {discriminator ? (
            <figure className="border border-line bg-surface/60">
              <div className="relative aspect-square w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element -- data-URI portrait */}
                <img
                  src={PORTRAIT_SRC}
                  alt="Md. Touheed Nawaz wearing black specs and a black AnonyMalist hoodie"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
                <span className="absolute top-3 right-3 rotate-[-3deg] border-2 border-accent bg-bg/80 px-2.5 py-1 font-mono text-label font-semibold tracking-[0.25em] text-accent uppercase">
                  Real ✓ Verified
                </span>
              </div>
              <figcaption className="border-t border-line px-4 py-3.5">
                <p className="font-display text-lg font-semibold">Md. Touheed Nawaz</p>
                <p className="mt-0.5 font-mono text-label tracking-[0.2em] text-muted uppercase">
                  aka AnonyMalist · Developer + AI Engineer
                </p>
              </figcaption>
            </figure>
          ) : (
            <AsciiPortrait />
          )}

          <div>
            <h3 className="font-mono text-label tracking-[0.25em] text-accent uppercase">
              Channels
            </h3>
            <ul className="mt-3 border border-line">
              <li className="flex items-center justify-between gap-3 px-4 py-3.5">
                <span className="font-medium">GitHub</span>
                <a
                  href="https://github.com/TouheedNawaz"
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                >
                  github.com/TouheedNawaz ↗
                </a>
              </li>
              {PLACEHOLDER_LINKS.map((label) => (
                <li
                  key={label}
                  className="flex items-center justify-between gap-3 border-t border-line px-4 py-3.5"
                >
                  <span className="font-medium">{label}</span>
                  <span className="border border-dashed border-line px-2 py-1 font-mono text-[0.65rem] tracking-widest text-muted uppercase">
                    Placeholder — to be added
                  </span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-mono text-label tracking-[0.25em] text-accent uppercase">
              Send a message
            </h3>
            <form
              className="mt-3 border border-line bg-surface/60 p-4"
              aria-describedby="contact-form-note"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono text-label tracking-[0.2em] text-muted uppercase">Your name</span>
                  <input
                    type="text"
                    name="name"
                    disabled
                    placeholder="Placeholder"
                    className="mt-1.5 w-full border border-line bg-bg px-3 py-2.5 text-sm disabled:opacity-60"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-label tracking-[0.2em] text-muted uppercase">Your email</span>
                  <input
                    type="email"
                    name="email"
                    disabled
                    placeholder="Placeholder"
                    className="mt-1.5 w-full border border-line bg-bg px-3 py-2.5 text-sm disabled:opacity-60"
                  />
                </label>
              </div>
              <label className="mt-3 block">
                <span className="font-mono text-label tracking-[0.2em] text-muted uppercase">Message</span>
                <textarea
                  name="message"
                  rows={4}
                  disabled
                  placeholder="Placeholder — form backend not connected yet"
                  className="mt-1.5 w-full border border-line bg-bg px-3 py-2.5 text-sm disabled:opacity-60"
                />
              </label>
              <button
                type="submit"
                disabled
                className="mt-4 cursor-not-allowed border border-line px-5 py-2.5 font-mono text-label tracking-[0.2em] text-muted uppercase"
              >
                Send — coming soon
              </button>
              <p id="contact-form-note" className="mt-3 text-sm text-muted">
                Placeholder form: the email backend isn&apos;t connected yet, so this
                doesn&apos;t send anything. Reach Touheed on GitHub meanwhile.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
