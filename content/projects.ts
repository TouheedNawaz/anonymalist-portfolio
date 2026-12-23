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
    title: "GAN Image Generation — MNIST",
    category: "real-world",
    status: "shipped",
    context: "Final year · 7th semester",
    oneLiner:
      "A generative adversarial network trained to generate handwritten-digit images from noise.",
    problem:
      "Can a model learn the distribution of handwritten digits well enough to " +
      "generate new, convincing samples from pure noise?",
    approach:
      "Trained a generator against a discriminator on the MNIST dataset — the " +
      "generator learns to turn latent noise into digit images while the " +
      "discriminator learns to tell generated digits from real ones.",
    result: undefined,
    featured: true,
    ...PLACEHOLDER,
    stack: ["PyTorch"],
  },
  {
    slug: "gan-celeba",
    title: "GAN Image Generation — CelebA",
    category: "real-world",
    status: "shipped",
    context: "Final year · 8th semester",
    oneLiner: "Scaling the GAN work up from digits to faces with the CelebA dataset.",
    problem:
      "Digits are forgiving; faces are not. Can the same adversarial approach " +
      "generate recognisable face images from latent noise?",
    approach:
      "Applied GAN image generation to the CelebA face dataset in the final " +
      "semester, building on the MNIST work from the semester before.",
    result: undefined,
    featured: true,
    ...PLACEHOLDER,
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
