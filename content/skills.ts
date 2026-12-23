import { z } from "zod";

/**
 * Tech stack — Touheed's own list, given 2026-12-23 (AI tools /
 * creative dev additions later the same day: Remotion, Three.js,
 * Claude, n8n, ChatGPT, Gemini, Antigravity, Kaggle, Hugging Face).
 * One source of truth: Generator renders tool-wall chips,
 * Discriminator renders grouped rows. Skills are plain text —
 * no glow, no links, no redirects (Touheed's call, 2026-12-23).
 * No proficiency bars or percentages, ever.
 */

const skillSchema = z.object({
  name: z.string().min(1),
  /** Real evidence only, shown as plain text. Omitted until proof. */
  receipt: z.string().optional(),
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
    label: "AI Tools & Platforms",
    labLabel: "Assistant machinery",
    skills: [
      { name: "Claude" },
      { name: "ChatGPT" },
      { name: "Gemini" },
      { name: "Antigravity" },
      { name: "n8n" },
      { name: "Kaggle" },
      { name: "Hugging Face" },
    ],
  },
  {
    label: "Engineering",
    labLabel: "Lab infrastructure",
    skills: [
      { name: "APIs" },
      { name: "System design" },
      { name: "Git" },
      { name: "GitHub", receipt: "github.com/TouheedNawaz" },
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
    label: "Creative Development",
    labLabel: "Generator tools",
    skills: [
      { name: "Remotion" },
      { name: "Three.js" },
      { name: "Canva" },
      { name: "draw.io" },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = z
  .array(categorySchema)
  .parse(rawCategories);
