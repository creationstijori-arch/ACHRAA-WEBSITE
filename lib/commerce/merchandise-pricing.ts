import {
  DEFAULT_INTERNATIONAL_PRICE_MULTIPLIER,
  MAX_INTERNATIONAL_PRICE_MULTIPLIER,
  MIN_INTERNATIONAL_PRICE_MULTIPLIER,
} from "@/data/pricing";
import { getCurrency } from "@/data/regions";
import { convertINR, getRate, MOCK_EXCHANGE_RATES } from "@/lib/commerce/exchange-rates";
import type { CurrencyCode, ExchangeRateTable, RegionCode } from "@/types/commerce";
import { getRegion } from "@/data/regions";

export type MerchandisePricingContext = {
  /** When true (India), multiplier is not applied. */
  domestic: boolean;
  /** International merchandise multiplier. Defaults to 2.5. */
  multiplier?: number;
};

/**
 * Apply the international merchandise rule exactly once to a catalogue INR amount.
 * Shipping, taxes, membership fees, and other non-merchandise amounts must not use this.
 */
export function merchandisePriceINR(
  catalogueINR: number,
  context: MerchandisePricingContext,
): number {
  if (!Number.isFinite(catalogueINR) || catalogueINR < 0) return 0;
  if (context.domestic) return catalogueINR;
  const multiplier = normalizeInternationalMultiplier(context.multiplier);
  // Round to nearest INR after multiplication to keep catalogue math stable.
  return Math.round(catalogueINR * multiplier);
}

export function normalizeInternationalMultiplier(value?: number): number {
  if (value == null || !Number.isFinite(value)) {
    return DEFAULT_INTERNATIONAL_PRICE_MULTIPLIER;
  }
  const clamped = Math.min(
    MAX_INTERNATIONAL_PRICE_MULTIPLIER,
    Math.max(MIN_INTERNATIONAL_PRICE_MULTIPLIER, value),
  );
  // Avoid floating noise (e.g. 2.5000001) while allowing admin decimals like 2.5.
  return Math.round(clamped * 1000) / 1000;
}

export function roundCurrencyAmount(amount: number, currency: CurrencyCode): number {
  const digits = getCurrency(currency).fractionDigits;
  const factor = 10 ** digits;
  return Math.round(amount * factor) / factor;
}

export function convertMerchandiseToLocal(
  catalogueINR: number,
  context: MerchandisePricingContext & {
    currency: CurrencyCode;
    rates?: ExchangeRateTable;
  },
): {
  catalogueINR: number;
  merchandiseINR: number;
  amountLocal: number;
  currency: CurrencyCode;
  rate: number;
  multiplierApplied: number;
} {
  const merchandiseINR = merchandisePriceINR(catalogueINR, context);
  const rates = context.rates ?? MOCK_EXCHANGE_RATES;
  const rate = getRate(context.currency, rates) ?? 1;
  const rawLocal = convertINR(merchandiseINR, context.currency, rates) ?? merchandiseINR;
  return {
    catalogueINR,
    merchandiseINR,
    amountLocal: roundCurrencyAmount(rawLocal, context.currency),
    currency: context.currency,
    rate,
    multiplierApplied: context.domestic ? 1 : normalizeInternationalMultiplier(context.multiplier),
  };
}

export function pricingContextForRegion(
  regionCode: RegionCode,
  multiplier?: number,
): MerchandisePricingContext & { regionCode: RegionCode; currency: CurrencyCode } {
  const region = getRegion(regionCode);
  return {
    regionCode: region.code as RegionCode,
    currency: region.currency,
    domestic: Boolean(region.domestic),
    multiplier: normalizeInternationalMultiplier(multiplier),
  };
}
