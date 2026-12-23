import { z } from "zod";

/**
 * Tech stack — Touheed's own list, given 2026-12-23.
 * One source of truth: Generator renders lab tools, Discriminator
 * renders verified rows. No proficiency bars or percentages — a
 * receipt (real proof) or nothing.
 */

const skillSchema = z.object({
  name: z.string().min(1),
  /** Real evidence only. Omitted until Touheed ties it to proof. */
  receipt: z.string().optional(),
  receiptHref: z.string().optional(),
});

const categorySchema = z.object({
  label: z.string().min(1),
  /** Generator-mode framing for the same category. */
  labLabel: z.string().min(1),
  skills: z.array(skillSchema).min(1),
});

export type Skill = z.infer<typeof skillSchema>;
export type SkillCategory = z.infer<typeof categorySchema>;

const rawCategories: SkillCategory[] = [
  {
    label: "Languages",
    labLabel: "Input languages",
    skills: [
      { name: "Java" },
      { name: "Python" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "SQL" },
    ],
  },
  {
    label: "AI / ML",
    labLabel: "Model machinery",
    skills: [
      {
        name: "PyTorch",
        receipt: "DCGAN on MNIST + SABNet face detection (Epoch 02)",
        receiptHref: "#experiments",
      },
      { name: "TensorFlow" },
      { name: "LangChain" },
      { name: "LangGraph" },
      { name: "GenAI fundamentals" },
      { name: "NumPy" },
      { name: "Pandas" },
    ],
  },
  {
    label: "Engineering",
    labLabel: "Lab infrastructure",
    skills: [
      { name: "APIs" },
      { name: "System design" },
      { name: "Git" },
      {
        name: "GitHub",
        receipt: "github.com/TouheedNawaz",
        receiptHref: "https://github.com/TouheedNawaz",
      },
      { name: "Postman" },
      { name: "VS Code" },
      { name: "DevOps concepts" },
      { name: "Shell scripting" },
      { name: "Windows / Linux" },
    ],
  },
  {
    label: "Security",
    labLabel: "Adversarial thinking",
    skills: [
      { name: "Cybersecurity" },
      { name: "Networking fundamentals" },
      { name: "Kali Linux" },
    ],
  },
  {
    label: "Design & Creative",
    labLabel: "Generator tools",
    skills: [{ name: "Canva" }, { name: "draw.io" }],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = z
  .array(categorySchema)
  .parse(rawCategories);
