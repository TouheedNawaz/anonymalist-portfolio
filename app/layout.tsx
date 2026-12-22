import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Space_Grotesk } from "next/font/google";
import ModeToggle from "@/components/mode/ModeToggle";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  // TODO: set metadataBase once the production domain is chosen.
  title: {
    default: "Md. Touheed Nawaz (AnonyMalist) — Latent Space Lab",
    template: "%s · Md. Touheed Nawaz",
  },
  description:
    "Portfolio of Md. Touheed Nawaz (AnonyMalist), developer and AI engineer. " +
    "GAN research, real-world systems and animated shorts — presented as a " +
    "training run with Generator and Discriminator modes.",
  keywords: [
    "Md. Touheed Nawaz",
    "AnonyMalist",
    "AI engineer",
    "developer",
    "GAN",
    "portfolio",
  ],
  authors: [{ name: "Md. Touheed Nawaz" }],
  openGraph: {
    type: "website",
    title: "Md. Touheed Nawaz (AnonyMalist) — Latent Space Lab",
    description:
      "Developer & AI engineer. Generator mode for the creative work, " +
      "Discriminator mode for the 60-second proof.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Touheed Nawaz (AnonyMalist) — Latent Space Lab",
    description: "Developer & AI engineer — portfolio as a GAN training run.",
  },
};

/**
 * Runs before first paint: resolves mode from ?mode= > localStorage >
 * generator and stamps it on <html data-mode>. This prevents a theme
 * flash; the Zustand store then hydrates from this attribute.
 * Keep the storage key in sync with lib/mode-store.ts.
 */
const modeInitScript = `(function(){try{var m=new URLSearchParams(location.search).get("mode");if(m!=="generator"&&m!=="discriminator"){m=localStorage.getItem("latent-space-mode");}if(m!=="generator"&&m!=="discriminator"){m="generator";}document.documentElement.dataset.mode=m;}catch(e){document.documentElement.dataset.mode="generator";}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-mode="generator"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: modeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-bg text-ink">
        <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
          <div className="mx-auto flex w-full max-w-7xl items-start justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
            <div className="pt-1">
              <p className="font-display text-base leading-tight font-semibold tracking-tight sm:text-lg">
                Md. Touheed Nawaz
              </p>
              <p className="font-mono text-label tracking-[0.2em] text-muted uppercase">
                aka <span className="text-accent">AnonyMalist</span>
              </p>
            </div>
            <ModeToggle />
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-line">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-6 font-mono text-label tracking-widest text-muted uppercase sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
            <p>
              Md. Touheed Nawaz · <span className="text-accent">AnonyMalist</span>
            </p>
            <p>Latent Space Lab — scaffold build</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
