import type { Metadata } from "next";
import Link from "next/link";
import ResumePrintButton from "@/components/sections/ResumePrintButton";
import { SKILL_CATEGORIES } from "@/content/skills";

export const metadata: Metadata = {
  title: "Resume — Md. Touheed Nawaz (AnonyMalist)",
  description:
    "Resume of Md. Touheed Nawaz — developer and AI engineer. B.Tech IT, published GAN research, SABNet face detection at 99.94% accuracy.",
};

/**
 * /resume — Touheed's original resume PDF, viewed as-is in a
 * designed container and downloadable in original form
 * (/resume.pdf serves the exact bytes; see lib/pdf/resume-data.ts
 * for why). A cleaned text version follows below for
 * accessibility/SEO — it deliberately does not repeat the phone
 * number from the PDF as HTML text.
 */

const PROJECTS = [
  {
    title: "SABNet — GAN-Generated Face Detection (final-year project)",
    body: "PyTorch detector for GAN-generated faces. 99.94% test accuracy, 0.9994 F1 and 1.000 ROC-AUC on 20,000 unseen images — 12 errors total (4 missed fakes, 8 false alarms).",
  },
  {
    title: "DCGAN Image Generation — MNIST (7th semester)",
    body: "Deep convolutional GAN trained in PyTorch for 50 epochs to generate handwritten-digit images from latent noise.",
  },
];

const ACTIVITIES = [
  "Internal college hackathon participant",
  "Technical content contributor",
  "Tech-Fest event coordinator",
  "Mentor / peer educator — OOP, DSA and Maths",
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="border-b border-line pb-2 font-mono text-label tracking-[0.3em] text-accent uppercase">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 print:max-w-none print:py-0">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/#contact"
          className="font-mono text-label tracking-[0.2em] text-muted uppercase underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
        >
          ← Back to portfolio
        </Link>
        <div className="flex flex-wrap gap-2">
          <a
            href="/resume.pdf?download=1"
            download
            className="bg-accent px-4 py-2 font-mono text-label font-bold tracking-[0.18em] text-accent-ink uppercase"
          >
            ↓ Download original PDF
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="border border-line px-4 py-2 font-mono text-label tracking-[0.18em] uppercase transition-colors hover:border-accent hover:text-accent"
          >
            Open ↗
          </a>
        </div>
      </div>

      {/* Original resume, as-is, in its container */}
      <figure className="mt-6 border border-accent/60 bg-surface shadow-[0_0_50px_-16px_var(--accent)] print:hidden">
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-bg px-4 py-2.5 font-mono text-label tracking-[0.18em] uppercase">
          <span>
            <span aria-hidden className="mr-2 text-accent">
              ●
            </span>
            Md. Touheed Nawaz — resume (original PDF)
          </span>
          <span className="text-muted">Scroll inside to read</span>
        </figcaption>
        <iframe
          src="/resume.pdf#toolbar=1&navpanes=0&view=FitH"
          title="Md. Touheed Nawaz resume — original PDF"
          className="h-[78dvh] w-full bg-white"
        />
      </figure>
      <p className="mt-3 text-sm text-muted print:hidden">
        On a small screen,{" "}
        <a href="/resume.pdf" target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4">
          open the PDF
        </a>{" "}
        or download it above. Text version below.
      </p>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-8 print:hidden">
        <h2 className="font-mono text-label tracking-[0.3em] text-accent uppercase">
          Text version
        </h2>
        <ResumePrintButton />
      </div>

      <header className="mt-8 print:mt-0">
        <h1 className="font-display text-h2 leading-tight font-semibold tracking-tight">
          Md. Touheed Nawaz
        </h1>
        <p className="mt-1 font-mono text-sm tracking-widest text-muted uppercase">
          aka AnonyMalist · Developer + AI Engineer
        </p>
        <p className="mt-3 text-sm text-muted">
          <a
            className="underline decoration-accent underline-offset-4"
            href="mailto:ntauhid4@gmail.com"
          >
            ntauhid4@gmail.com
          </a>
          {" · "}
          <a
            className="underline decoration-accent underline-offset-4"
            href="https://github.com/TouheedNawaz"
          >
            github.com/TouheedNawaz
          </a>
          {" · "}
          <a
            className="underline decoration-accent underline-offset-4"
            href="https://www.linkedin.com/in/md-touheed-nawaz"
          >
            linkedin.com/in/md-touheed-nawaz
          </a>
        </p>
        <p className="mt-4 text-body">
          Problem solver and good thinker who loves building cool things with code to
          solve real-world problems — from GANs that generate images to systems
          that detect them.
        </p>
      </header>

      <Section title="Education">
        <p className="font-medium">
          B.Tech, Information Technology — Bengal Institute of Technology, Kolkata
        </p>
        <p className="text-sm text-muted">CGPA 7.5 · 2022–2026</p>
      </Section>

      <Section title="Research">
        <p className="font-medium">
          “Detection of GAN-Generated Images Using Machine Learning and Deep Learning: A Comprehensive Survey”
        </p>
        <p className="text-sm text-muted">
          Co-author · peer-reviewed · Springer-indexed conference · 2025
        </p>
      </Section>

      <Section title="Projects">
        <ul className="space-y-4">
          {PROJECTS.map((project) => (
            <li key={project.title}>
              <p className="font-medium">{project.title}</p>
              <p className="text-sm text-muted">{project.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Technical Skills">
        <dl className="space-y-2">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.label}
              className="grid grid-cols-1 gap-0.5 sm:grid-cols-[11rem_1fr] sm:gap-4"
            >
              <dt className="font-mono text-label tracking-[0.2em] text-accent uppercase">
                {category.label}
              </dt>
              <dd className="text-sm">
                {category.skills.map((skill) => skill.name).join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Activities">
        <ul className="list-inside list-disc space-y-1 text-sm">
          {ACTIVITIES.map((activity) => (
            <li key={activity}>{activity}</li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
