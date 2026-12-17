"use client";

import { create } from "zustand";
import {
  DEFAULT_INTERNATIONAL_PRICE_MULTIPLIER,
  type PricingSettings,
} from "@/data/pricing";
import { normalizeInternationalMultiplier } from "@/lib/commerce/merchandise-pricing";

interface PricingSettingsState {
  internationalMultiplier: number;
  updatedAt: string | null;
  hasHydrated: boolean;
  setFromServer: (settings: PricingSettings) => void;
  setHasHydrated: (value: boolean) => void;
}

export const usePricingSettingsStore = create<PricingSettingsState>((set) => ({
  internationalMultiplier: DEFAULT_INTERNATIONAL_PRICE_MULTIPLIER,
  updatedAt: null,
  hasHydrated: false,
  setFromServer: (settings) =>
    set({
      internationalMultiplier: normalizeInternationalMultiplier(
        settings.internationalMultiplier,
      ),
      updatedAt: settings.updatedAt,
      hasHydrated: true,
    }),
  setHasHydrated: (value) => set({ hasHydrated: value }),
}));

export function useInternationalMultiplier() {
  return usePricingSettingsStore((s) => s.internationalMultiplier);
}
