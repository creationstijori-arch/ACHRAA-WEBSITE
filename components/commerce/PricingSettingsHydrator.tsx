"use client";

import { useEffect } from "react";
import type { PricingSettings } from "@/data/pricing";
import { usePricingSettingsStore } from "@/store/pricing-settings-store";

/** Loads admin-configured international multiplier for client pricing. */
export function PricingSettingsHydrator() {
  const setFromServer = usePricingSettingsStore((s) => s.setFromServer);
  const setHasHydrated = usePricingSettingsStore((s) => s.setHasHydrated);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/pricing/settings", { cache: "no-store" });
        const data = (await res.json()) as { ok?: boolean; settings?: PricingSettings };
        if (!cancelled && data.ok && data.settings) {
          setFromServer(data.settings);
          return;
        }
      } catch {
        // Fall through to default multiplier.
      }
      if (!cancelled) setHasHydrated(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [setFromServer, setHasHydrated]);

  return null;
}
