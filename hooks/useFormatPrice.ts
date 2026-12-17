"use client";

import { useCallback, useMemo } from "react";
import { convertAndFormatINR } from "@/lib/commerce/currency";
import { merchandisePriceINR } from "@/lib/commerce/merchandise-pricing";
import { useInternationalMultiplier } from "@/store/pricing-settings-store";
import { useActiveRegion } from "@/store/region-store";

/**
 * Formats INR amounts into the shopper's selected currency.
 * Use formatMerchandisePrice for catalogue product prices (applies 2.5× internationally).
 * Use formatPrice for shipping, membership fees, and other non-merchandise amounts.
 */
export function useFormatPrice() {
  const region = useActiveRegion();
  const multiplier = useInternationalMultiplier();

  const formatPrice = useCallback(
    (amountINR: number) =>
      convertAndFormatINR(amountINR, region.currency, { locale: region.locale }).formatted,
    [region.currency, region.locale],
  );

  const convertPrice = useCallback(
    (amountINR: number) => convertAndFormatINR(amountINR, region.currency, { locale: region.locale }),
    [region.currency, region.locale],
  );

  const formatMerchandisePrice = useCallback(
    (catalogueINR: number) => {
      const merchandiseINR = merchandisePriceINR(catalogueINR, {
        domestic: Boolean(region.domestic),
        multiplier,
      });
      return convertAndFormatINR(merchandiseINR, region.currency, {
        locale: region.locale,
      }).formatted;
    },
    [region.currency, region.locale, region.domestic, multiplier],
  );

  const convertMerchandisePrice = useCallback(
    (catalogueINR: number) => {
      const merchandiseINR = merchandisePriceINR(catalogueINR, {
        domestic: Boolean(region.domestic),
        multiplier,
      });
      return convertAndFormatINR(merchandiseINR, region.currency, {
        locale: region.locale,
      });
    },
    [region.currency, region.locale, region.domestic, multiplier],
  );

  return useMemo(
    () => ({
      formatPrice,
      convertPrice,
      formatMerchandisePrice,
      convertMerchandisePrice,
      merchandiseMultiplier: region.domestic ? 1 : multiplier,
      isInternationalPricing: !region.domestic,
      currency: region.currency,
      regionCode: region.code,
      regionName: region.name,
      isIndicative: region.currency !== "INR",
      rateLabel:
        region.currency === "INR"
          ? "Base currency (INR)"
          : "Mock rates for prototype — not live market rates",
    }),
    [
      formatPrice,
      convertPrice,
      formatMerchandisePrice,
      convertMerchandisePrice,
      region,
      multiplier,
    ],
  );
}
