"use client";

import { useEffect, useState } from "react";
import ModeToggle from "@/components/mode/ModeToggle";
import { navSectionsForMode } from "@/lib/sections";
import { useModeStore } from "@/lib/mode-store";
import { usePaletteStore } from "@/lib/palette-store";

/**
 * Sticky site header: identity, epoch nav, command-palette trigger,
 * Generator/Discriminator toggle, and an accessible mobile menu.
 * The scroll progress bar lives in EpochProgress, rendered above this.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const openPalette = usePaletteStore((s) => s.setOpen);
  const mode = useModeStore((s) => s.mode);
  const hydrated = useModeStore((s) => s.hydrated);
  // Mode-only sections (Playground / How I Think) renumber per mode.
  const navSections = navSectionsForMode(hydrated ? mode : "generator");

  // Close the mobile menu on Escape and when the viewport grows to desktop.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
        {/* Identity */}
        <a
          href="#hero"
          className="min-w-0 shrink-0"
          aria-label="Md. Touheed Nawaz — home"
        >
          <span className="block truncate font-display text-base leading-tight font-semibold tracking-tight sm:text-lg">
            Md. Touheed Nawaz
          </span>
          <span className="block font-mono text-label tracking-[0.2em] text-muted uppercase">
            aka <span className="text-accent">AnonyMalist</span>
          </span>
        </a>

        {/* Desktop epoch nav */}
        <nav aria-label="Epochs" className="hidden items-center gap-1 xl:flex">
          {navSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`px-3 py-2 font-mono text-label tracking-widest text-muted uppercase transition-colors hover:text-accent ${section.generatorOnly ? "only-generator" : ""} ${section.discriminatorOnly ? "only-discriminator" : ""}`}
            >
              <span className="mr-1 text-accent/70">{section.epoch}</span>
              {section.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Command palette trigger */}
          <button
            type="button"
            onClick={() => openPalette(true)}
            aria-label="Open command palette"
            className="flex min-h-10 items-center gap-2 border border-line bg-surface px-2.5 py-2 font-mono text-label text-muted transition-colors hover:border-accent hover:text-ink sm:px-3"
          >
            <span aria-hidden className="text-accent">
              /
            </span>
            <span className="hidden sm:inline">Commands</span>
            <kbd
              aria-hidden
              className="hidden border border-line px-1 text-[0.625rem] tracking-wider md:inline"
            >
              ⌘K
            </kbd>
          </button>

          {/* Mode toggle: desktop inline, mobile inside the menu */}
          <div className="hidden md:block">
            <ModeToggle recruiterTag />
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex min-h-10 min-w-10 items-center justify-center border border-line bg-surface font-mono text-sm text-ink xl:hidden"
          >
            <span aria-hidden>{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-bg xl:hidden">
          <nav
            aria-label="Epochs (mobile)"
            className="mx-auto w-full max-w-7xl px-4 py-3 sm:px-6"
          >
            <ul className="flex flex-col">
              {navSections.map((section) => (
                <li
                  key={section.id}
                  className={
                    section.generatorOnly
                      ? "only-generator"
                      : section.discriminatorOnly
                        ? "only-discriminator"
                        : undefined
                  }
                >
                  <a
                    href={`#${section.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-3 border-b border-line/60 py-3 font-mono text-sm tracking-widest uppercase last:border-b-0"
                  >
                    <span className="text-accent">{section.epoch}</span>
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between gap-3 py-3 md:hidden">
              <span className="font-mono text-label tracking-[0.2em] text-muted uppercase">
                Mode
              </span>
              <ModeToggle />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
