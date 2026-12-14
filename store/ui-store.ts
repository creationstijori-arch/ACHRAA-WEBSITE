"use client";

import { create } from "zustand";
import type { Product } from "@/types";

interface UiState {
  isMenuOpen: boolean;
  isSearchOpen: boolean;
  isRegionSelectorOpen: boolean;
  quickViewProduct: Product | null;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openRegionSelector: () => void;
  closeRegionSelector: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  isMenuOpen: false,
  isSearchOpen: false,
  isRegionSelectorOpen: false,
  quickViewProduct: null,
  openMenu: () => set({ isMenuOpen: true }),
  closeMenu: () => set({ isMenuOpen: false }),
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
  openRegionSelector: () => set({ isRegionSelectorOpen: true }),
  closeRegionSelector: () => set({ isRegionSelectorOpen: false }),
  openQuickView: (product) => set({ quickViewProduct: product }),
  closeQuickView: () => set({ quickViewProduct: null }),
}));
