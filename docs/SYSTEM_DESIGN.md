# Latent Space Lab — System Design

Owner: Md. Touheed Nawaz (AnonyMalist)
Status: Approved direction, 2026-12-22. Next.js stack approved by Touheed.
Prototype reference: `variant-a-desktop-prototype` (Variant A look, desktop-first)

## 1. Product goal

A functional, dynamic, fully responsive portfolio for developer + AI engineer
Md. Touheed Nawaz, built around one idea: the site is a GAN training run.
Visitors scroll through Epochs; a Generator ⇄ Discriminator toggle switches
between the creative presentation and the recruiter-fast proof presentation.

Primary audiences, in order:
1. Recruiters / hiring managers — must reach paper, projects, resume, contact in <60s.
2. Fellow developers / AI people — depth: architecture, training controls, case studies.
3. Creative audience — animated shorts, AnonyMalist identity, play.

## 2. Core principle: one source of truth, two presentations

All content (projects, paper, skills, creative work) is stored ONCE as typed
data. Generator and Discriminator are two renderings of the same data.
No duplicated copy, no mode-specific content files.

Mode resolution order:
1. URL query `?mode=discriminator` (shareable recruiter link for resume/LinkedIn)
2. Saved preference (localStorage)
3. Default: Generator

Toggling updates the URL (shallow) + localStorage, so any view is shareable.

## 3. Tech stack (approved)

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router) + React + TypeScript | SEO, static speed, API routes, recognisable to recruiters |
| Styling | Tailwind CSS + CSS variables | Theme flip via variables; utility speed |
| Animation | Motion (Framer Motion) + custom Canvas | UI motion; Canvas for ASCII portrait, noise, GAN playground |
| Content | Typed data files + MDX case studies | Content-as-code; no DB needed at launch |
| State | Zustand | Mode, filters, command palette — small and simple |
| Email | Resend (via Next API route) | Contact form actually delivers |
| Hosting | Vercel + GitHub | Push = preview deploy; production on main |
| Testing | Playwright + Lighthouse CI | Every screen size, performance budgets |
| Tooling | VS Code, Node LTS, pnpm, Git, Chrome DevTools | Touheed's PC workflow |

Deliberately NOT at launch: database, CMS, auth. Add Sanity (CMS) or Supabase
(guestbook/reactions) later only if a real need appears.

## 4. Information architecture

Routes:
- `/` — Home: Epoch 00 Hero → 01 Identity → 02 Experiments → 03 GAN Playground
  → 04 Research → 05 How I Think → 06 Creative Lab → 07 Skills → 08 Contact
- `/experiments/[slug]` — full case study per project (MDX)
- `/paper` — research paper page (abstract, contribution, citation, BibTeX copy)
- `/resume` — redirect/embed of resume PDF (also downloadable)
- `/?mode=discriminator` — recruiter entry point

Experiments categories (exactly 4 tabs, per Touheed):
All · Creative · Real-World Systems · Small Projects

Known real content so far:
- GAN image generation — MNIST (7th semester)
- GAN image generation — CelebA (8th semester)
- Co-authored published research paper (details TBD from Touheed)
- Animated shorts (Creative Lab)
- Identity: Md. Touheed Nawaz, tag AnonyMalist, ASCII portrait (Epoch 08)

Everything else stays a clearly labelled placeholder until Touheed supplies it.
No invented metrics, venues, stacks, or links. Ever.

## 5. Data model

```ts
type Category = "creative" | "real-world" | "small";

interface Project {
  slug: string;
  title: string;
  category: Category;
  status: "shipped" | "in-progress" | "planned";
  oneLiner: string;
  problem: string;
  approach: string;
  architecture: string[];        // diagram nodes / layers
  contribution: string;          // what Touheed personally did
  result?: string;               // only real, verified outcomes
  stack: string[];               // only confirmed technologies
  links: { github?: string; live?: string; paper?: string };
  media: { poster?: string; video?: string };
  featured: boolean;
}

interface Paper {
  title: string; venue: string; year: number;
  authors: string[]; abstract: string;
  contribution: string; citation: string; bibtex: string; url?: string;
}

interface Skill {
  name: string;
  receipt: string;               // proof: project/paper/result, not a % bar
  projectSlug?: string;
}
```

Validation: Zod schemas at build time — a malformed project file fails the
build, never the visitor's page.

## 6. Component architecture

```
app/
  layout.tsx            fonts, theme provider, nav, footer, command palette
  page.tsx              home (Epoch sections)
  experiments/[slug]/   case studies (MDX)
  paper/  resume/
  api/contact/route.ts  Resend email + spam guard (honeypot + rate limit)
components/
  mode/        ModeToggle, RecruiterCTA, useMode (Zustand + URL sync)
  sections/    Hero, Identity, Experiments, Playground, Research,
               HowIThink, CreativeLab, Skills, Contact
  interactive/ AsciiPortrait, NoiseTiles, TrainingControls,
               EpochSlider, LossChart, CommandPalette (cmdk)
  ui/          Button, Tag, Card, SectionHeading, Stamp
content/
  projects/*.mdx  paper.ts  skills.ts  site.ts
lib/           mode store, ascii sampler, clarity model, seo helpers
public/        portrait, posters, resume.pdf, og image
```

Rendering strategy:
- Static generation for all pages (fast, cheap, SEO-complete).
- Client components only where interaction lives (toggle, sliders, ASCII,
  filters, palette) — the rest ships zero JS.
- GitHub stats: fetched server-side, cached/revalidated hourly (ISR).
- Images: next/image, AVIF/WebP, explicit sizes — no layout shift.

## 7. Signature interactions (from prototype, productionised)

1. Generator ⇄ Discriminator toggle + recruiter CTA ("Verify me in 60 seconds").
2. Training controls — Gradient flow, Learning rate (non-monotonic: too high
   destabilises), Latent dimension (z), Sampling temperature → live
   Sample Clarity meter; hero noise resolves into samples.
3. GAN playground epoch slider — noise tiles clean into digits, loss-chart
   marker moves. Clearly labelled illustrative.
4. ASCII portrait (Epoch 08, bottom-right) — coloured ASCII sampled from the
   cleaned portrait; cursor/touch reveals the clear image in a feathered
   circle; click/focus reveals full. No looping scanline (Touheed disliked it).
5. Slash-command palette (`/` or Cmd/Ctrl+K): /projects /paper /gan /lab
   /contact /anonymalist.
6. Experiment filters (4 tabs), case-study pages, copy-citation button.

## 8. Responsive design system

- Breakpoints: 360 / 640 / 768 / 1024 / 1280 / 1536, fluid between them.
- Type: clamp() scale — Space Grotesk display, IBM Plex Mono labels,
  italic serif accents (Instrument Serif). No fixed pixel headlines.
- Layout: CSS grid sections; Epoch rail collapses to top progress on mobile;
  portrait stacks below contact CTAs; tabs scroll horizontally on small screens.
- Touch: ASCII reveal via drag, tap toggles; sliders get large hit areas.
- Ultrawide: max content width with graph-grid background extending full-bleed.
- Test matrix in Playwright: 360×740, 768×1024, 1280×800, 1920×1080.

## 9. Design tokens

Generator: bg #10110E, ink #F2EFE6, accent lime #C8F169.
Discriminator: bg paper #F2EFE6, ink #10110E, accent burnt orange #FF5A26.
Graph grid + pixel noise backgrounds, hairline borders, small radii,
mono lab labels (EPOCH 0X, FIG. 0X, SAMPLE 08 / REAL).
Theme = CSS variables on [data-mode]; components never hard-code mode colours.

## 10. Accessibility & performance budgets

- Keyboard: full nav, visible focus, palette, tabs (arrow keys), sliders.
- prefers-reduced-motion: no lag/reveal animation, instant state changes.
- Contrast: lime/orange only for large text, labels, accents — body text
  always ink-on-bg at AA+.
- Budgets: LCP < 2.0s (4G), CLS < 0.05, JS < 180KB gzip on home,
  Lighthouse ≥ 95 across categories. Canvas work precomputed, rAF-throttled.

## 11. SEO & sharing

- Metadata per route, Open Graph image = ASCII portrait + name/tag.
- Person + CreativeWork structured data (JSON-LD).
- Sitemap, robots, canonical URLs; discriminator link shares correctly.

## 12. Build order

1. ✅ System design (this doc)
2. Scaffold: Next.js + TS + Tailwind + fonts + tokens + mode system
3. Layout: nav, toggle, recruiter CTA, footer, command palette shell
4. Sections Epoch 00–08 with placeholder-labelled content
5. Interactions: training controls, playground, ASCII portrait, filters
6. Case-study + paper pages; contact API (Resend)
7. Real content swap (paper, links, resume, stack, metrics from Touheed)
8. Responsive + accessibility + performance pass (Playwright/Lighthouse)
9. Deploy: GitHub → Vercel → custom domain → recruiter link on resume

## 13. Open inputs needed from Touheed (before step 7)

- Paper: title, venue, year, link, abstract, his contribution
- GitHub, LinkedIn, email, resume PDF
- Confirmed stack/frameworks; GAN architecture + any real metrics/samples
- Other real-world systems; planned small projects; shorts titles/links
- Domain name preference; jobs vs freelance vs both
