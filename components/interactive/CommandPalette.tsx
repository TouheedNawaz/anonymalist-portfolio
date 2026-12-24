"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useModeStore } from "@/lib/mode-store";
import { usePaletteStore } from "@/lib/palette-store";
import { epochForSection } from "@/lib/sections";

/**
 * Slash-command palette — Touheed's own command language for the site.
 *
 * Open:  "/" anywhere (while not typing), Cmd/Ctrl+K, or the header button.
 * Close: Escape, backdrop click, or running a command.
 * Keys:  ↑/↓ to move, Enter to run. Focus is trapped while open and
 *        restored to the trigger on close.
 *
 * Hand-rolled instead of cmdk: the command list is small and fixed, so a
 * dependency would add weight without adding capability. Styling follows
 * the mode tokens, so it flips lime/orange with the rest of the site.
 */

interface Command {
  /** Slash name shown to the visitor, e.g. "/projects" */
  name: string;
  description: string;
  /** Extra words that should match this command while filtering. */
  keywords: string;
  run: () => void;
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  // Keep the URL shareable: preserve ?mode=, update the hash.
  const url = new URL(window.location.href);
  url.hash = id;
  window.history.replaceState(null, "", url);
}

export default function CommandPalette() {
  const open = usePaletteStore((s) => s.open);
  const setOpen = usePaletteStore((s) => s.setOpen);
  const setMode = useModeStore((s) => s.setMode);
  const mode = useModeStore((s) => s.mode);

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const commands = useMemo<Command[]>(() => {
    const epoch = (id: string) => epochForSection(id, mode);
    return [
      {
        name: "/projects",
        description: `Epoch ${epoch("experiments")} — Experiments`,
        keywords: "work portfolio case studies",
        run: () => scrollToId("experiments"),
      },
      // Playground is Generator-only: Discriminator never offers it.
      ...(mode === "generator"
        ? [
            {
              name: "/gan",
              description: `Epoch ${epoch("playground")} — Playground Arcade`,
              keywords: "playground arcade games scale agent packet",
              run: () => scrollToId("playground"),
            },
          ]
        : []),
      {
        name: "/paper",
        description: `Epoch ${epoch("research")} — Research paper`,
        keywords: "research publication citation",
        run: () => scrollToId("research"),
      },
      {
        name: "/stack",
        description: `Epoch ${epoch("skills")} — Tech Stack`,
        keywords: "skills tools tech stack languages",
        run: () => scrollToId("skills"),
      },
      {
        name: "/contact",
        description: `Epoch ${epoch("contact")} — Contact`,
        keywords: "email hire talk message",
        run: () => scrollToId("contact"),
      },
      {
        name: "/anonymalist",
        description: `Epoch ${epoch("identity")} — Identity`,
        keywords: "whoami about touheed identity tag",
        run: () => scrollToId("identity"),
      },
      {
        name: "/generator",
        description: "Switch to Generator mode (creative)",
        keywords: "mode creative lime",
        run: () => setMode("generator", { instant: true }),
      },
      {
        name: "/discriminator",
        description: "Switch to Discriminator mode (recruiter proof)",
        keywords: "mode recruiter proof verify orange",
        run: () => setMode("discriminator", { instant: true }),
      },
      {
        name: "/top",
        description: `Back to Epoch ${epoch("hero")} — Hero`,
        keywords: "home start hero up",
        run: () => scrollToId("hero"),
      },
    ];
  }, [setMode, mode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\//, "");
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.name.slice(1).includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.keywords.includes(q),
    );
  }, [commands, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
    restoreFocusRef.current?.focus();
  }, [setOpen]);

  const runCommand = useCallback(
    (command: Command) => {
      close();
      // Let the dialog unmount before scrolling so focus restore
      // doesn't fight the scroll position.
      requestAnimationFrame(() => command.run());
    },
    [close],
  );

  // Global open shortcuts: "/" and Cmd/Ctrl+K.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        restoreFocusRef.current = document.activeElement as HTMLElement;
        setOpen(true);
      } else if (e.key === "/" && !typing && !open) {
        e.preventDefault();
        restoreFocusRef.current = document.activeElement as HTMLElement;
        setOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  // On open: remember trigger (header button path), focus input, lock scroll.
  useEffect(() => {
    if (!open) return;
    if (!restoreFocusRef.current) {
      restoreFocusRef.current = document.activeElement as HTMLElement;
    }
    inputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      restoreFocusRef.current = null;
    };
  }, [open]);

  // Keep the active option visible while arrowing through a long list.
  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  if (!open) return null;

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const command = filtered[activeIndex];
      if (command) runCommand(command);
    } else if (e.key === "Tab") {
      // Focus trap: the input is the only tabbable element by design,
      // so keep focus here instead of letting it escape behind the dialog.
      e.preventDefault();
      inputRef.current?.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close command palette"
        onClick={close}
        className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
        tabIndex={-1}
      />

      <div className="relative w-full max-w-xl border border-line bg-bg shadow-2xl">
        {/* Prompt row */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span aria-hidden className="font-mono text-accent">
            /
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder={
              mode === "generator"
                ? "Type a command — projects, gan, paper…"
                : "Type a command — projects, paper, contact…"
            }
            aria-label="Command"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={
              filtered[activeIndex]
                ? `command-${filtered[activeIndex].name.slice(1)}`
                : undefined
            }
            className="w-full bg-transparent font-mono text-sm text-ink outline-none placeholder:text-muted"
          />
          <kbd
            aria-hidden
            className="shrink-0 border border-line px-1.5 py-0.5 font-mono text-[0.625rem] tracking-wider text-muted"
          >
            ESC
          </kbd>
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <ul
            ref={listRef}
            id="command-list"
            role="listbox"
            aria-label="Commands"
            className="max-h-[50vh] overflow-y-auto py-2"
          >
            {filtered.map((command, index) => {
              const active = index === activeIndex;
              const isCurrentMode =
                (command.name === "/generator" && mode === "generator") ||
                (command.name === "/discriminator" && mode === "discriminator");
              return (
                <li
                  key={command.name}
                  id={`command-${command.name.slice(1)}`}
                  role="option"
                  aria-selected={active}
                  data-index={index}
                >
                  <button
                    type="button"
                    tabIndex={-1}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => runCommand(command)}
                    className={`flex w-full items-baseline gap-3 px-4 py-2.5 text-left transition-colors ${
                      active ? "bg-surface" : ""
                    }`}
                  >
                    <span
                      className={`font-mono text-sm font-semibold ${
                        active ? "text-accent" : "text-ink"
                      }`}
                    >
                      {command.name}
                    </span>
                    <span className="truncate text-sm text-muted">
                      {command.description}
                    </span>
                    {isCurrentMode && (
                      <span className="ml-auto shrink-0 font-mono text-[0.625rem] tracking-widest text-accent uppercase">
                        active
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="px-4 py-6 font-mono text-sm text-muted">
            No command matches “{query}” — try{" "}
            {mode === "generator"
              ? "/projects, /gan, /paper"
              : "/projects, /paper, /contact"}
            .
          </p>
        )}

        <p className="border-t border-line px-4 py-2.5 font-mono text-[0.625rem] tracking-widest text-muted uppercase">
          ↑↓ navigate · Enter run · Esc close
        </p>
      </div>
    </div>
  );
}
