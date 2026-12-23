import type { Mode } from "@/lib/mode-store";

/**
 * Single source of truth for the home-page Epoch sections.
 * Header nav, the epoch rail and the command palette all read from here,
 * so adding/renaming a section updates every navigation surface at once.
 *
 * Generator: Hero 00, Identity 01, Experiments 02, Playground 03,
 * Research 04, Tech Stack 05, Contact 06.
 * Discriminator (recruiter proof path): Hero 00, Identity 01,
 * Experiments 02, Research 03, How I Think 04, Tech Stack 05,
 * Contact 06 — no Playground (recruiters won't play), and How I
 * Think lives only here (removed from Generator 2026-12-23).
 * Creative Lab / animated shorts were removed everywhere
 * (2026-12-23): the videos are AI-made from his prompts, so they
 * are not presented as his creative work.
 * Anchor ids never change; hashes for absent sections redirect
 * (components/sections/HashRedirects.tsx).
 */

export interface EpochSection {
  /** Anchor id on the home page, e.g. "experiments" -> /#experiments */
  id: string;
  /** Two-digit epoch number shown in mono labels, e.g. "02" */
  epoch: string;
  /** Short label for nav / rail */
  label: string;
  /** Full heading used by the section shell */
  heading: string;
  /** Honest one-liner: real content summary or a building-next note. */
  note: string;
  /** Show in the header nav (space is tight; the rail/palette show all). */
  inNav?: boolean;
  /** Generator-only section: absent entirely in Discriminator mode. */
  generatorOnly?: boolean;
  /** Discriminator-only section: absent entirely in Generator mode. */
  discriminatorOnly?: boolean;
}

export const EPOCH_SECTIONS: EpochSection[] = [
  {
    id: "hero",
    epoch: "00",
    label: "Hero",
    heading: "Latent Space Lab",
    note: "Noise in, identity out.",
  },
  {
    id: "identity",
    epoch: "01",
    label: "Identity",
    heading: "Md. Touheed Nawaz, aka AnonyMalist",
    note: "Md. Touheed Nawaz, aka AnonyMalist — developer, AI engineer, problem solver.",
  },
  {
    id: "experiments",
    epoch: "02",
    label: "Experiments",
    heading: "Experiments",
    note: "Creative, Real-World Systems and Small Projects — sampled and verified.",
    inNav: true,
  },
  {
    id: "playground",
    epoch: "03",
    label: "Playground",
    heading: "Playground Arcade",
    note: "Three playable games: Scale or Crash, Agent Maze, Packet Defender.",
    inNav: true,
    generatorOnly: true,
  },
  {
    id: "research",
    epoch: "04",
    label: "Research",
    heading: "Research",
    note: "The published paper — co-author, with citation.",
    inNav: true,
  },
  {
    id: "thinking",
    epoch: "04",
    label: "How I Think",
    heading: "How I Think",
    note: "Generate, discriminate, repeat — the working method.",
    discriminatorOnly: true,
  },
  {
    id: "skills",
    epoch: "05",
    label: "Skills",
    heading: "Tech Stack",
    note: "Tech stack, grouped for a fast scan — no percentage bars.",
  },
  {
    id: "contact",
    epoch: "06",
    label: "Contact",
    heading: "Contact",
    note: "ASCII portrait and contact channels.",
    inNav: true,
  },
];

export const NAV_SECTIONS = EPOCH_SECTIONS.filter((s) => s.inNav);

/**
 * Sections visible in a mode, renumbered sequentially from 00 so
 * neither mode has a gap where a mode-only section was removed.
 */
export function sectionsForMode(mode: Mode): EpochSection[] {
  return EPOCH_SECTIONS.filter((s) =>
    mode === "generator" ? !s.discriminatorOnly : !s.generatorOnly,
  ).map((s, i) => ({ ...s, epoch: String(i).padStart(2, "0") }));
}

export function navSectionsForMode(mode: Mode): EpochSection[] {
  return sectionsForMode(mode).filter((s) => s.inNav);
}

/** Mode-aware epoch number for a section id, e.g. research: 04 / 03. */
export function epochForSection(id: string, mode: Mode): string {
  return (
    sectionsForMode(mode).find((s) => s.id === id)?.epoch ??
    EPOCH_SECTIONS.find((s) => s.id === id)?.epoch ??
    "00"
  );
}
