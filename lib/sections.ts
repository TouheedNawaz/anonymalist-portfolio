/**
 * Single source of truth for the home-page Epoch sections.
 * Header nav, the epoch rail and the command palette all read from here,
 * so adding/renaming a section updates every navigation surface at once.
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
    heading: "GAN Playground",
    note: "Epoch slider and loss curves — noise resolving into samples (illustrative).",
    inNav: true,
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
    epoch: "05",
    label: "How I Think",
    heading: "How I Think",
    note: "Generate, discriminate, repeat — the working method.",
  },
  {
    id: "lab",
    epoch: "06",
    label: "Lab",
    heading: "Creative Lab",
    note: "Animated shorts and creative experiments.",
    inNav: true,
  },
  {
    id: "skills",
    epoch: "07",
    label: "Skills",
    heading: "Tech Stack",
    note: "Tech stack with receipts, not percentage bars.",
  },
  {
    id: "contact",
    epoch: "08",
    label: "Contact",
    heading: "Contact",
    note: "ASCII portrait and contact channels.",
    inNav: true,
  },
];

export const NAV_SECTIONS = EPOCH_SECTIONS.filter((s) => s.inNav);
