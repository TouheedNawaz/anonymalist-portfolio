import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Space_Grotesk } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EpochProgress from "@/components/layout/EpochProgress";
import CommandPalette from "@/components/interactive/CommandPalette";
import RecruiterPill from "@/components/mode/RecruiterPill";
import ModeMorph from "@/components/mode/ModeMorph";
import BootSequence from "@/components/interactive/BootSequence";
import MagneticTrail from "@/components/interactive/MagneticTrail";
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
    "GAN research, real-world systems and a playable arcade — presented as a " +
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
const modeInitScript = `(function(){try{var m=new URLSearchParams(location.search).get("mode");if(m!=="generator"&&m!=="discriminator"){m=localStorage.getItem("latent-space-mode");}if(m!=="generator"&&m!=="discriminator"){m="generator";}document.documentElement.dataset.mode=m;if(m==="generator"&&!sessionStorage.getItem("latent-space-booted")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.boot="show";}}catch(e){document.documentElement.dataset.mode="generator";}})();`;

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
        {/* Skip link: first tab stop, visible on focus. */}
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[70] focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-semibold focus:text-accent-ink"
        >
          Skip to content
        </a>

        <EpochProgress />
        <Header />

        <main id="content" className="flex-1">
          {children}
        </main>

        <Footer />
        <RecruiterPill />
        <CommandPalette />
        <ModeMorph />
        <MagneticTrail />
        <BootSequence />
      </body>
    </html>
  );
}
