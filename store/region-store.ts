"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_REGION_CODE, getRegion } from "@/data/regions";
import type { RegionCode } from "@/types/commerce";

interface RegionState {
  regionCode: RegionCode;
  hasHydrated: boolean;
  setRegion: (code: RegionCode) => void;
  setHasHydrated: (value: boolean) => void;
}

export const useRegionStore = create<RegionState>()(
  persist(
    (set) => ({
      regionCode: DEFAULT_REGION_CODE,
      hasHydrated: false,
      setRegion: (code) => {
        const region = getRegion(code);
        if (!region.shippingSupported) return;
        set({ regionCode: region.code as RegionCode });
      },
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "achraa-region",
      partialize: (state) => ({ regionCode: state.regionCode }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

export function useActiveRegion() {
  const regionCode = useRegionStore((s) => s.regionCode);
  const hasHydrated = useRegionStore((s) => s.hasHydrated);
  // Match SSR until persisted region is ready — avoids currency hydration mismatches
  return getRegion(hasHydrated ? regionCode : DEFAULT_REGION_CODE);
}
