import { create } from "zustand";

/**
 * Command palette open/closed state.
 * Kept in its own tiny store so the header trigger button and the
 * global keyboard shortcut can both drive the same palette instance.
 */
interface PaletteState {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
}

export const usePaletteStore = create<PaletteState>((set, get) => ({
  open: false,
  setOpen: (open) => set({ open }),
  toggle: () => set({ open: !get().open }),
}));
