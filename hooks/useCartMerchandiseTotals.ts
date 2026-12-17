"use client";

import { useMemo } from "react";
import {
  merchandiseCatalogueDiscountINR,
  merchandiseSubtotalINR,
} from "@/lib/commerce/cart-pricing";
import { useInternationalMultiplier } from "@/store/pricing-settings-store";
import { useActiveRegion } from "@/store/region-store";
import { useCartStore } from "@/store/cart-store";

/**
 * Region-reactive cart merchandise totals (catalogue INR × international rule).
 * Recomputes when region or admin multiplier changes.
 */
export function useCartMerchandiseTotals() {
  const items = useCartStore((s) => s.items);
  const region = useActiveRegion();
  const multiplier = useInternationalMultiplier();

  return useMemo(() => {
    const context = {
      domestic: Boolean(region.domestic),
      multiplier,
    };
    const merchandiseSubtotal = merchandiseSubtotalINR(items, context);
    const catalogueDiscount = merchandiseCatalogueDiscountINR(items, context);
    return {
      items,
      context,
      merchandiseSubtotalINR: merchandiseSubtotal,
      catalogueDiscountINR: catalogueDiscount,
      domestic: Boolean(region.domestic),
      multiplier: context.domestic ? 1 : multiplier,
    };
  }, [items, region.domestic, multiplier]);
}
