import type { CurrencyCode, ExchangeRateTable } from "@/types/commerce";

/**
 * MOCK exchange rates — clearly labelled for prototype use.
 * Values are units of foreign currency per 1 INR.
 * Production: replace getExchangeRates() with a verified FX API adapter.
 */
export const MOCK_EXCHANGE_RATES: ExchangeRateTable = {
  base: "INR",
  source: "mock",
  label: "Mock rates for prototype — not live market rates",
  updatedAt: "2026-12-07",
  rates: {
    INR: 1,
    USD: 0.012,
    GBP: 0.0094,
    AED: 0.044,
    CAD: 0.0165,
    AUD: 0.0182,
    SGD: 0.0158,
    SAR: 0.045,
    EUR: 0.011,
    JPY: 1.8,
  },
};

export interface ExchangeRateService {
  getRates: () => Promise<ExchangeRateTable>;
}

export const mockExchangeRateService: ExchangeRateService = {
  async getRates() {
    return MOCK_EXCHANGE_RATES;
  },
};

/** Swap this export when a production FX API is connected. */
export const exchangeRateService: ExchangeRateService = mockExchangeRateService;

export function getRate(currency: CurrencyCode, table: ExchangeRateTable = MOCK_EXCHANGE_RATES) {
  return table.rates[currency] ?? null;
}

export function convertINR(
  amountINR: number,
  currency: CurrencyCode,
  table: ExchangeRateTable = MOCK_EXCHANGE_RATES,
): number | null {
  const rate = getRate(currency, table);
  if (rate == null) return null;
  return amountINR * rate;
}
