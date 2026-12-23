"use client";

import AsciiPortrait from "@/components/interactive/AsciiPortrait";
import { PORTRAIT_SRC } from "@/content/portrait";
import { useModeStore } from "@/lib/mode-store";
import SectionHeading from "@/components/sections/SectionHeading";

/**
 * Epoch 06 — Contact (both modes).
 * Generator: coloured-ASCII portrait, clear image revealed around
 * the cursor/touch. Discriminator: clean verified ID card.
 * Real channels: GitHub, email, LinkedIn, resume (/resume).
 * X and Instagram handles are not given yet — placeholder rows,
 * disabled, never invented. The form does not fake sending.
 */

type IconName = "github" | "mail" | "linkedin" | "resume" | "x" | "instagram";

/** Inline brand icons — currentColor so they follow Generator/Discriminator tokens. */
function ChannelIcon({ name }: { name: IconName }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true,
    className: "h-5 w-5 shrink-0",
  } as const;
  switch (name) {
    case "github":
      return (
        <svg {...common} viewBox="0 0 496 512">
          <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3 0-5.2-1.6-5.2-3.6 0-2 2.3-3.6 5.2-3.6 3 0 5.2 1.6 5.2 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.9.7 5.6-.7 6.2-2.7.7-2-1.3-4.3-4.3-4.9-2.9-.7-5.6.7-6.2 2.7zm44.2-1.7c-2.9 1-4.9 3.1-4.6 5.2.3 2 2.9 3.3 5.9 2.7 2.9-.7 4.9-3.1 4.6-5.2-.3-2-2.9-3.3-5.9-2.7zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.5 38.6 58.9 27.5 73.4 21 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.8 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.8-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.7-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.1 5.6 2.3 1.6-1.3 1.6-3.6 0-5.9-1.4-2.3-4-3.1-5.6-2.3z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common}>
          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z" />
        </svg>
      );
    case "x":
      return (
        <svg {...common}>
          <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.25" />
          <circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none" />
        </svg>
      );
    case "mail":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <path d="m3.5 7 8.5 6 8.5-6" />
        </svg>
      );
    case "resume":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M6 2.5h8L19.5 8v13.5h-13.5Z" />
          <path d="M13.5 2.5V8.5h6M9 13h6M9 16.5h6" />
        </svg>
      );
  }
}

const CHANNELS: {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}[] = [
  {
    icon: "github",
    label: "GitHub",
    value: "github.com/TouheedNawaz ↗",
    href: "https://github.com/TouheedNawaz",
    external: true,
  },
  {
    icon: "mail",
    label: "Email",
    value: "ntauhid4@gmail.com",
    href: "mailto:ntauhid4@gmail.com",
  },
  {
    icon: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/md-touheed-nawaz ↗",
    href: "https://www.linkedin.com/in/md-touheed-nawaz",
    external: true,
  },
  { icon: "resume", label: "Resume", value: "View resume →", href: "/resume" },
  { icon: "x", label: "X (Twitter)", value: "Placeholder — handle to be added" },
  { icon: "instagram", label: "Instagram", value: "Placeholder — handle to be added" },
];

export default function Contact() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const discriminator = hydrated && mode === "discriminator";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <SectionHeading
          id="contact-heading"
          sectionId="contact"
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
              ? "Md. Touheed Nawaz, aka AnonyMalist — developer and AI engineer. GitHub, email, LinkedIn and resume are live below; X and Instagram handles are being added."
              : undefined
          }
        />

        {/* Speech bubble from Touheed's reference: cream bubble, tail,
            hard accent shadow (lime in Generator, orange in
            Discriminator), "real" in orange italic serif. */}
        <div className="relative mt-7 ml-1 w-fit max-w-full">
          <p className="relative rounded-2xl border-2 border-[#10110e] bg-[#f2efe6] px-4 py-3 font-display text-base font-semibold sm:px-5 sm:text-xl text-[#10110e] shadow-[7px_7px_0_0_var(--accent)]">
            That&apos;s me — let&apos;s build something{" "}
            <em className="font-serif font-normal text-[#ff5a26] italic">real.</em>
          </p>
          <span
            aria-hidden
            className="absolute -bottom-[9px] left-10 h-4 w-4 rotate-45 border-r-2 border-b-2 border-[#10110e] bg-[#f2efe6]"
          />
        </div>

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
              {CHANNELS.map((channel, i) => (
                <li
                  key={channel.label}
                  className={`flex items-center justify-between gap-3 px-4 py-3.5 ${
                    i > 0 ? "border-t border-line" : ""
                  }`}
                >
                  <span className="flex items-center gap-3 font-medium">
                    <span className="text-accent">
                      <ChannelIcon name={channel.icon} />
                    </span>
                    {channel.label}
                  </span>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      aria-label={`${channel.label}: ${channel.value}`}
                      className="text-right font-mono text-sm break-all underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
                    >
                      {channel.value}
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="border border-dashed border-line px-2 py-1 text-right font-mono text-[0.65rem] tracking-widest text-muted uppercase"
                    >
                      {channel.value}
                    </span>
                  )}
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
                  <span className="font-mono text-label tracking-[0.2em] text-muted uppercase">
                    Your name
                  </span>
                  <input
                    type="text"
                    name="name"
                    disabled
                    placeholder="Placeholder"
                    className="mt-1.5 w-full border border-line bg-bg px-3 py-2.5 text-sm disabled:opacity-60"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-label tracking-[0.2em] text-muted uppercase">
                    Your email
                  </span>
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
                <span className="font-mono text-label tracking-[0.2em] text-muted uppercase">
                  Message
                </span>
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
                doesn&apos;t send anything. Email him directly meanwhile — the address is
                in Channels above.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
