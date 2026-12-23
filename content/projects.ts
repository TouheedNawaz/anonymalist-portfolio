import { z } from "zod";

/**
 * Experiments content — one source of truth, two presentations.
 *
 * Generator and Discriminator render this same data differently.
 * Only confirmed facts live here. Anything Touheed has not supplied yet
 * (stack, links, metrics, architecture detail) stays empty or is a
 * clearly labelled placeholder — never invented.
 *
 * Zod validates at import time, so a malformed entry fails the build,
 * never the visitor's page.
 */

export const CATEGORIES = ["creative", "real-world", "small"] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  creative: "Creative",
  "real-world": "Real-World Systems",
  small: "Small Projects",
};

const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  category: z.enum(CATEGORIES),
  status: z.enum(["shipped", "in-progress", "planned"]),
  /** Short context line, e.g. "Final year · 7th semester". */
  context: z.string().min(1),
  oneLiner: z.string().min(1),
  problem: z.string().min(1),
  approach: z.string().min(1),
  /** Diagram nodes / layers. Empty until Touheed confirms the details. */
  architecture: z.array(z.string()),
  /** What Touheed personally did. Placeholder until he confirms. */
  contribution: z.string().min(1),
  /** Only real, verified outcomes. Omitted until then. */
  result: z.string().optional(),
  /** Only confirmed technologies. Empty until Touheed confirms his stack. */
  stack: z.array(z.string()),
  links: z.object({
    github: z.string().url().optional(),
    live: z.string().url().optional(),
    paper: z.string().url().optional(),
  }),
  featured: z.boolean(),
});

export type Project = z.infer<typeof projectSchema>;

const PLACEHOLDER = {
  contribution: "Placeholder — Touheed to confirm his exact contribution.",
  architecture: [] as string[],
  stack: [] as string[],
  links: {},
};

const rawProjects: Project[] = [
  {
    slug: "gan-mnist",
    title: "DCGAN Image Generation — MNIST",
    category: "real-world",
    status: "shipped",
    context: "Final year · 7th semester",
    oneLiner:
      "A deep convolutional GAN trained for 50 epochs to generate handwritten-digit images from noise.",
    problem:
      "Can a model learn the distribution of handwritten digits well enough to " +
      "generate new, convincing samples from pure noise?",
    approach:
      "Trained a DCGAN in PyTorch for 50 epochs on MNIST — the generator " +
      "learns to turn latent noise into digit images while the discriminator " +
      "learns to tell generated digits from real ones.",
    architecture: ["DCGAN", "Generator ⇄ Discriminator", "50 training epochs"],
    contribution:
      "Built and trained the DCGAN in PyTorch (7th-semester final-year work).",
    result: "Trained for 50 epochs in PyTorch.",
    featured: true,
    links: {},
    stack: ["PyTorch"],
  },
  {
    slug: "sabnet-gan-face-detection",
    title: "SABNet — GAN-Generated Face Detection",
    category: "real-world",
    status: "shipped",
    context: "Final-year project · 8th semester",
    oneLiner:
      "A PyTorch detector for GAN-generated faces — 99.94% test accuracy on 20,000 unseen images.",
    problem:
      "GAN-generated faces are increasingly hard to tell from real ones. Can a " +
      "detector reliably catch synthetic faces without flagging real people?",
    approach:
      "Built SABNet in PyTorch to detect GAN-generated faces and evaluated it " +
      "on 20,000 unseen images, building on the earlier MNIST DCGAN work.",
    architecture: ["SABNet detector", "PyTorch", "20,000-image unseen test set"],
    contribution:
      "Built and evaluated SABNet, the final-year GAN-generated face-detection project.",
    result:
      "99.94% test accuracy · 0.9994 F1 · 1.000 ROC-AUC on 20,000 unseen images — 12 errors total (4 missed fakes, 8 false alarms).",
    featured: true,
    links: {},
    stack: ["PyTorch"],
  },
  {
    slug: "animated-shorts",
    title: "Animated Shorts",
    category: "creative",
    status: "in-progress",
    context: "Creative work · vertical shorts",
    oneLiner:
      "Vertical animated shorts — flat-paint characters in lit 3D worlds, built with code.",
    problem:
      "How do you make short-form animation that looks hand-crafted but is " +
      "produced like software — reusable, programmable, repeatable?",
    approach:
      "A code-driven animation pipeline with a locked visual style, so each " +
      "short is directed and rendered programmatically rather than drawn frame by frame.",
    result: undefined,
    featured: true,
    ...PLACEHOLDER,
  },
  // Small Projects: planned, unnamed on purpose. No invented project names —
  // these become real entries when Touheed picks what to build.
  ...[1, 2, 3].map((n): Project => ({
    slug: `small-project-${n}`,
    title: "Small project — coming soon",
    category: "small",
    status: "planned",
    context: "Planned",
    oneLiner: "Placeholder — Touheed will name and build this one.",
    problem: "Placeholder — problem statement coming with the project.",
    approach: "Placeholder — approach coming with the project.",
    architecture: [],
    contribution: "Placeholder — to be written when the project exists.",
    stack: [],
    links: {},
    featured: false,
  })),
];

/** Validated at import: bad content fails the build, not the visitor. */
export const PROJECTS: Project[] = z.array(projectSchema).parse(rawProjects);

export function projectsByCategory(category: Category | "all"): Project[] {
  return category === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === category);
}
