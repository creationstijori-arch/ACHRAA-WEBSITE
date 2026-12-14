"use client";

import { useCallback, useMemo } from "react";
import { convertAndFormatINR } from "@/lib/commerce/currency";
import { useActiveRegion } from "@/store/region-store";

/**
 * Formats INR base catalogue prices into the shopper's selected currency.
 */
export function useFormatPrice() {
  const region = useActiveRegion();

  const formatPrice = useCallback(
    (amountINR: number) =>
      convertAndFormatINR(amountINR, region.currency, { locale: region.locale }).formatted,
    [region.currency, region.locale],
  );

  const convertPrice = useCallback(
    (amountINR: number) => convertAndFormatINR(amountINR, region.currency, { locale: region.locale }),
    [region.currency, region.locale],
  );

  return useMemo(
    () => ({
      formatPrice,
      convertPrice,
      currency: region.currency,
      regionCode: region.code,
      regionName: region.name,
      isIndicative: region.currency !== "INR",
      rateLabel:
        region.currency === "INR"
          ? "Base currency (INR)"
          : "Mock rates for prototype — not live market rates",
    }),
    [formatPrice, convertPrice, region],
  );
}
