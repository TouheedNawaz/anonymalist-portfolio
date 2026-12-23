"use client";

import { useEffect, useRef, useState } from "react";
import {
  CATEGORY_LABELS,
  PROJECTS,
  projectsByCategory,
  type Category,
  type Project,
} from "@/content/projects";
import { useModeStore } from "@/lib/mode-store";

/**
 * Epoch 02 — Experiments.
 * Exactly four tabs (Touheed's spec): All / Creative / Real-World
 * Systems / Small Projects. Same project data, two presentations:
 * Generator = visual cards, Discriminator = evidence rows.
 * Card opens a detail modal; unknown fields show labelled
 * placeholders, never invented stack/links/metrics.
 */

type Tab = Category | "all";
const TABS: { value: Tab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "creative", label: "Creative" },
  { value: "real-world", label: "Real-World Systems" },
  { value: "small", label: "Small Projects" },
];

const STATUS_LABEL: Record<Project["status"], string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  planned: "Planned",
};

export default function Experiments() {
  const mode = useModeStore((s) => s.mode);
  const [tab, setTab] = useState<Tab>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visible = projectsByCategory(tab);

  // Arrow-key tab navigation (roving tabindex, WAI-ARIA tabs pattern).
  const onTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (index + 1) % TABS.length;
    if (e.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = TABS.length - 1;
    if (next === null) return;
    e.preventDefault();
    setTab(TABS[next].value);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="experiments"
      aria-labelledby="experiments-heading"
      className="border-t border-line"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <p className="font-mono text-label tracking-[0.3em] text-muted uppercase">
          Epoch 02 · Experiments
        </p>
        <h2
          id="experiments-heading"
          className="mt-3 font-display text-h2 leading-tight font-semibold tracking-tight"
        >
          Experiments, <em className="font-serif font-normal italic">sampled</em> &amp;
          verified
        </h2>
        <p className="mt-4 max-w-2xl text-body text-muted">
          Creative work, real-world systems, and the small projects coming next. Open any
          card for the full breakdown.
        </p>

        <div
          role="tablist"
          aria-label="Experiment categories"
          className="mt-8 flex gap-px overflow-x-auto border border-line bg-line"
        >
          {TABS.map(({ value, label }, i) => {
            const count = projectsByCategory(value).length;
            const active = tab === value;
            return (
              <button
                key={value}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`tab-${value}`}
                aria-selected={active}
                aria-controls="experiments-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => setTab(value)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
                className={`min-h-12 flex-1 px-4 py-3 font-mono text-label tracking-widest whitespace-nowrap uppercase transition-colors ${
                  active
                    ? "bg-accent font-semibold text-accent-ink"
                    : "bg-bg text-muted hover:text-ink"
                }`}
              >
                {label} <span aria-label={`${count} projects`}>({count})</span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id="experiments-panel"
          aria-labelledby={`tab-${tab}`}
          className={
            mode === "discriminator"
              ? "mt-6 border border-line"
              : "mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
          }
        >
          {visible.length === 0 ? (
            <p className="border border-dashed border-line p-6 text-muted sm:col-span-2 xl:col-span-3">
              Nothing here yet — creative experiments will land in this tab as
              Touheed builds them. No placeholders pretending to be work.
            </p>
          ) : null}
          {visible.map((project) =>
            mode === "discriminator" ? (
              <EvidenceRow
                key={project.slug}
                project={project}
                onOpen={() => setSelected(project)}
              />
            ) : (
              <ProjectCard
                key={project.slug}
                project={project}
                onOpen={() => setSelected(project)}
              />
            ),
          )}
        </div>

        <p className="mt-4 font-mono text-label tracking-widest text-muted uppercase">
          {visible.length} of {PROJECTS.length} samples · placeholders labelled, nothing
          invented
        </p>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function Meta({ project }: { project: Project }) {
  return (
    <p className="font-mono text-label tracking-widest text-muted uppercase">
      <span className="text-accent">{CATEGORY_LABELS[project.category]}</span>
      {" · "}
      {project.context}
      {" · "}
      {STATUS_LABEL[project.status]}
    </p>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group border border-line bg-surface/50 p-5 text-left transition-colors hover:border-accent"
    >
      <Meta project={project} />
      <h3 className="mt-3 font-display text-h3 leading-snug font-semibold tracking-tight">
        {project.title}
      </h3>
      <p className="mt-2 text-sm text-muted">{project.oneLiner}</p>
      <p className="mt-4 font-mono text-label tracking-widest text-accent uppercase">
        Open experiment →
      </p>
    </button>
  );
}

function EvidenceRow({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="grid w-full grid-cols-1 gap-1 border-t border-line p-4 text-left transition-colors first:border-t-0 hover:bg-surface sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-4"
    >
      <span>
        <span className="font-display text-lg font-semibold tracking-tight">
          {project.title}
        </span>
        <span className="mt-0.5 block text-sm text-muted">{project.oneLiner}</span>
      </span>
      <Meta project={project} />
    </button>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<Element | null>(null);

  useEffect(() => {
    previouslyFocused.current = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      if (previouslyFocused.current instanceof HTMLElement) {
        previouslyFocused.current.focus();
      }
    };
  }, [onClose]);

  const rows: [string, string][] = [
    ["Problem", project.problem],
    ["Approach", project.approach],
    [
      "Architecture",
      project.architecture.length
        ? project.architecture.join(" → ")
        : "Placeholder — Touheed to confirm architecture details.",
    ],
    ["My contribution", project.contribution],
    ["Result", project.result ?? "Placeholder — no verified metrics added yet."],
    [
      "Stack",
      project.stack.length
        ? project.stack.join(", ")
        : "Placeholder — Touheed to confirm his stack.",
    ],
  ];

  const links = Object.entries(project.links).filter(([, v]) => v);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto border border-line bg-bg p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <Meta project={project} />
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-h3 leading-snug font-semibold tracking-tight"
            >
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close experiment details"
            className="min-h-11 min-w-11 shrink-0 border border-line font-mono text-lg transition-colors hover:border-accent hover:text-accent"
          >
            ×
          </button>
        </div>

        <p className="mt-3 text-body text-muted">{project.oneLiner}</p>

        <dl className="mt-6 border border-line">
          {rows.map(([term, detail], i) => (
            <div
              key={term}
              className={`grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[9rem_1fr] sm:gap-3 ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <dt className="font-mono text-label tracking-[0.2em] text-accent uppercase">
                {term}
              </dt>
              <dd className="text-sm">{detail}</dd>
            </div>
          ))}
        </dl>

        {links.length > 0 ? (
          <p className="mt-5 flex flex-wrap gap-3">
            {links.map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="border border-accent px-4 py-2 font-mono text-label tracking-widest text-accent uppercase"
              >
                {name} ↗
              </a>
            ))}
          </p>
        ) : (
          <p className="mt-5 font-mono text-label tracking-widest text-muted uppercase">
            Links: placeholder — none added yet
          </p>
        )}
      </div>
    </div>
  );
}
