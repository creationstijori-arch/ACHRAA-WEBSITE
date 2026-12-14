"use client";

import { QuickViewModal } from "@/components/product/QuickViewModal";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchModal } from "@/components/layout/SearchModal";
import { RegionSelector } from "@/components/commerce/RegionSelector";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
      <RegionSelector />
    </>
  );
}
