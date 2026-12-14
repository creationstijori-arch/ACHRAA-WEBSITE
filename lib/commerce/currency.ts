import { getCurrency } from "@/data/regions";
import { convertINR, MOCK_EXCHANGE_RATES } from "@/lib/commerce/exchange-rates";
import type { ConvertedMoney, CurrencyCode, ExchangeRateTable } from "@/types/commerce";

export function formatCurrencyAmount(
  amount: number,
  currency: CurrencyCode,
  locale?: string,
): string {
  const definition = getCurrency(currency);
  return new Intl.NumberFormat(locale ?? definition.locale, {
    style: "currency",
    currency,
    maximumFractionDigits: definition.fractionDigits,
    minimumFractionDigits: definition.fractionDigits,
  }).format(amount);
}

/**
 * Convert an INR base amount into the shopper's display currency.
 * Falls back to INR with an indicative label when rates are unavailable.
 */
export function convertAndFormatINR(
  amountINR: number,
  currency: CurrencyCode,
  options?: {
    locale?: string;
    rates?: ExchangeRateTable;
  },
): ConvertedMoney {
  const rates = options?.rates ?? MOCK_EXCHANGE_RATES;
  const converted = convertINR(amountINR, currency, rates);

  if (converted == null || Number.isNaN(converted)) {
    return {
      amountINR,
      amountLocal: amountINR,
      currency: "INR",
      formatted: formatCurrencyAmount(amountINR, "INR", options?.locale),
      isIndicative: true,
      rateLabel: "Exchange rate unavailable — showing INR base price",
    };
  }

  return {
    amountINR,
    amountLocal: converted,
    currency,
    formatted: formatCurrencyAmount(converted, currency, options?.locale),
    isIndicative: rates.source === "mock" && currency !== "INR",
    rateLabel: rates.label,
  };
}

/** Backward-compatible INR formatter used by SEO and server contexts. */
export function formatINR(amount: number): string {
  return formatCurrencyAmount(amount, "INR");
}
