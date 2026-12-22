"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_REGION_CODE, getRegion } from "@/data/regions";
import type { RegionCode } from "@/types/commerce";

interface RegionState {
  regionCode: RegionCode;
  /** True after the visitor explicitly confirms a shopping region (welcome or change). */
  hasConfirmedRegion: boolean;
  hasHydrated: boolean;
  setRegion: (code: RegionCode) => boolean;
  confirmRegion: (code: RegionCode) => boolean;
  setHasHydrated: (value: boolean) => void;
}

type PersistedRegion = {
  regionCode?: RegionCode;
  hasConfirmedRegion?: boolean;
};

export const useRegionStore = create<RegionState>()(
  persist(
    (set) => ({
      regionCode: DEFAULT_REGION_CODE,
      hasConfirmedRegion: false,
      hasHydrated: false,
      setRegion: (code) => {
        const region = getRegion(code);
        if (!region.shippingSupported) return false;
        set({ regionCode: region.code as RegionCode, hasConfirmedRegion: true });
        return true;
      },
      confirmRegion: (code) => {
        const region = getRegion(code);
        if (!region.shippingSupported) return false;
        set({
          regionCode: region.code as RegionCode,
          hasConfirmedRegion: true,
        });
        return true;
      },
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "achraa-region",
      partialize: (state) => ({
        regionCode: state.regionCode,
        hasConfirmedRegion: state.hasConfirmedRegion,
      }),
      merge: (persisted, current) => {
        const stored = (persisted ?? {}) as PersistedRegion;
        // Only an explicit confirmation skips the welcome gate.
        // A bare regionCode (defaults / old drafts) must not auto-enter the site.
        return {
          ...current,
          ...stored,
          hasConfirmedRegion: stored.hasConfirmedRegion === true,
        };
      },
      onRehydrateStorage: () => (_state, error) => {
        if (error) {
          console.warn("[achraa-region] rehydration failed", error);
        }
        // Defer past React's synchronous hydrateRoot pass so SSR and initial
        // client render match 100%, then unlock region state immediately.
        if (typeof window !== "undefined") {
          window.setTimeout(() => {
            useRegionStore.setState({ hasHydrated: true });
          }, 0);
        }
      },
    },
  ),
);

// Safety: if persist never finishes (private mode quirks), unblock promptly.
if (typeof window !== "undefined") {
  window.setTimeout(() => {
    if (!useRegionStore.getState().hasHydrated) {
      useRegionStore.setState({ hasHydrated: true });
    }
  }, 150);
}

export function useActiveRegion() {
  const regionCode = useRegionStore((s) => s.regionCode);
  const hasHydrated = useRegionStore((s) => s.hasHydrated);
  // Match SSR until persisted region is ready — avoids currency hydration mismatches
  return getRegion(hasHydrated ? regionCode : DEFAULT_REGION_CODE);
}

/** Soft locale suggestion only — never auto-applies a region. */
export function suggestRegionFromLocale(locale?: string): RegionCode {
  const value = (
    locale || (typeof navigator !== "undefined" ? navigator.language : "") || ""
  ).toLowerCase();
  const regionTag = value.split("-")[1] ?? "";

  const byTag: Record<string, RegionCode> = {
    in: "IN",
    us: "US",
    gb: "GB",
    uk: "GB",
    ae: "AE",
    ca: "CA",
    au: "AU",
    sg: "SG",
    sa: "SA",
    fr: "FR",
    de: "DE",
    it: "IT",
    jp: "JP",
  };

  if (regionTag && byTag[regionTag]) return byTag[regionTag];
  if (value.startsWith("fr")) return "FR";
  if (value.startsWith("de")) return "DE";
  if (value.startsWith("it")) return "IT";
  if (value.startsWith("ja")) return "JP";

  return DEFAULT_REGION_CODE;
}
