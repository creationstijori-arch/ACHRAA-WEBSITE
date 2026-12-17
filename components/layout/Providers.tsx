"use client";

import { QuickViewModal } from "@/components/product/QuickViewModal";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchModal } from "@/components/layout/SearchModal";
import { PricingSettingsHydrator } from "@/components/commerce/PricingSettingsHydrator";
import { RegionSelector } from "@/components/commerce/RegionSelector";
import { WelcomeRegionGate } from "@/components/commerce/WelcomeRegionGate";

/**
 * Site-wide providers. WelcomeRegionGate is the application entry gate:
 * children (homepage, product pages, etc.) do not mount until a region is confirmed.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WelcomeRegionGate>
      <PricingSettingsHydrator />
      {children}
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
      <RegionSelector />
    </WelcomeRegionGate>
  );
}
