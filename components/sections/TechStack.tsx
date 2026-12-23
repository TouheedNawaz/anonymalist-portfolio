"use client";

import { SKILL_CATEGORIES, type Skill } from "@/content/skills";
import { useModeStore } from "@/lib/mode-store";
import SectionHeading from "@/components/sections/SectionHeading";

/**
 * Epoch 07 — Tech Stack (Epoch 06 in Discriminator).
 * Same data (content/skills.ts), two presentations:
 * Discriminator = grouped verified rows with receipts where real
 * proof exists; Generator = the lab's tool wall. No % bars, ever.
 */

function Receipt({ skill }: { skill: Skill }) {
  if (!skill.receipt) return <span className="text-muted">—</span>;
  if (!skill.receiptHref) return <span>{skill.receipt}</span>;
  const external = skill.receiptHref.startsWith("http");
  return (
    <a
      href={skill.receiptHref}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
    >
      {skill.receipt} {external ? "↗" : "→"}
    </a>
  );
}

export default function TechStack() {
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  const discriminator = hydrated && mode === "discriminator";

  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-t border-line">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <SectionHeading
          id="skills-heading"
          sectionId="skills"
          label="Tech Stack"
          heading={
            discriminator ? (
              <>
                Skills, with{" "}
                <em className="font-serif font-normal text-accent italic">receipts.</em>
              </>
            ) : (
              <>
                Tools of the{" "}
                <em className="font-serif font-normal text-accent italic">lab.</em>
              </>
            )
          }
          note={
            discriminator
              ? "Everything Touheed works with, grouped for a fast scan. Receipts link to real proof where it exists — no percentage bars, no invented levels."
              : "The machinery behind the experiments. Switch to Discriminator for the verified, receipt-backed version."
          }
        />

        {discriminator ? (
          <div className="mt-8 border border-line bg-surface/60">
            {SKILL_CATEGORIES.map((cat, ci) => (
              <div key={cat.label} className={ci > 0 ? "border-t border-line" : ""}>
                <h3 className="px-4 pt-4 font-mono text-label tracking-[0.25em] text-accent uppercase">
                  {cat.label}
                </h3>
                <dl className="px-4 pb-2">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="grid grid-cols-[1fr_auto] items-baseline gap-3 border-b border-line/60 py-2.5 last:border-b-0 sm:grid-cols-[14rem_1fr]"
                    >
                      <dt className="font-medium">{skill.name}</dt>
                      <dd className="text-right text-sm sm:text-left">
                        <Receipt skill={skill} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.label} className="border border-line bg-surface/60 p-5">
                <p className="font-mono text-label tracking-[0.25em] text-muted uppercase">
                  {cat.labLabel}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold">{cat.label}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <li key={skill.name}>
                      {skill.receiptHref ? (
                        <a
                          href={skill.receiptHref}
                          {...(skill.receiptHref.startsWith("http")
                            ? { target: "_blank", rel: "noreferrer" }
                            : {})}
                          className="inline-block border border-accent/60 px-2.5 py-1 font-mono text-sm text-accent transition-colors hover:bg-accent hover:text-accent-ink"
                          title={skill.receipt}
                        >
                          {skill.name}
                        </a>
                      ) : (
                        <span className="inline-block border border-line px-2.5 py-1 font-mono text-sm">
                          {skill.name}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
